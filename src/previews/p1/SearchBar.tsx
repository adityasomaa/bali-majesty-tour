"use client";

import { useMemo, useState } from "react";
import { Listbox, type Option } from "@/components/form/Listbox";
import { DateField } from "@/components/form/DateField";
import { travelerOptions } from "@/components/form/useEnquiry";
import { useNavigate } from "@/components/shared/Transition";
import { useHref } from "@/components/shared/PreviewBase";
import { categories, tours, toursIn } from "@/content";
import { IconCalendar, IconCompass, IconUsers } from "./Icons";

/**
 * The hero search bar, made real: pick a kind of trip or one tour, a date and
 * the party size. A category goes to its page; a tour (or a date) goes to the
 * enquiry with everything filled in; nothing chosen goes to all tours.
 */
export function SearchBar() {
  const href = useHref();
  const navigate = useNavigate();
  const [what, setWhat] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("");

  const options = useMemo<Option<string>[]>(() => {
    const cats = categories.map((c) => ({ value: `cat:${c.key}`, label: c.title, hint: `${toursIn(c.key).length} trips` }));
    const seen = new Set<string>();
    const ts: Option<string>[] = [];
    for (const t of tours) {
      if (seen.has(t.title)) continue;
      seen.add(t.title);
      ts.push({ value: `tour:${t.slug}`, label: t.title });
    }
    return [...cats, ...ts];
  }, []);

  const submit = () => {
    const [kind, key] = what.split(":") as [string, string | undefined];
    if (kind === "cat" && key && !date && !people) {
      navigate(href(key === "car-hire" ? "/car-hire" : `/tours/category/${key}`));
      return;
    }
    if (!what && !date && !people) {
      navigate(href("/tours"));
      return;
    }
    const q = new URLSearchParams();
    if (kind === "tour" && key) {
      const t = tours.find((x) => x.slug === key);
      if (t) q.set("tour", t.title);
    } else if (kind === "cat" && key) {
      const c = categories.find((x) => x.key === key);
      if (c) q.set("interest", c.title);
    }
    if (date) q.set("date", date);
    if (people) q.set("travelers", people);
    navigate(`${href("/contact")}?${q.toString()}#enquiry`);
  };

  return (
    <form
      className="p1-search"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      aria-label="Find a tour"
    >
      <div className="p1-search__field">
        <span className="p1-icon-tile p1-search__icon">
          <IconCompass size={20} />
        </span>
        <span className="p1-search__label" aria-hidden="true">
          Where do you want to go?
        </span>
        <Listbox
          label="Where do you want to go? Choose a kind of trip or a tour"
          value={what}
          options={options}
          onChange={setWhat}
          placeholder="Ubud, Nusa Penida, ATV…"
        />
      </div>
      <div className="p1-search__field">
        <span className="p1-icon-tile p1-search__icon">
          <IconCalendar size={20} />
        </span>
        <span className="p1-search__label" aria-hidden="true">
          Travel date
        </span>
        <DateField id="p1-search-date" label="Travel date" value={date} onChange={setDate} placeholder="Choose a date" />
      </div>
      <div className="p1-search__field">
        <span className="p1-icon-tile p1-search__icon">
          <IconUsers size={20} />
        </span>
        <span className="p1-search__label" aria-hidden="true">
          Travellers
        </span>
        <Listbox label="Travellers" value={people} options={travelerOptions} onChange={setPeople} placeholder="How many of you?" />
      </div>
      <button type="submit" className="p1-btn p1-btn--primary shrink-0">
        Find My Journey
      </button>
    </form>
  );
}
