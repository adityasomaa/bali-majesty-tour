import { Rise, Words } from "@/previews/p2/motion";
import { Btn, href } from "@/previews/p2/ui";

export default function NotFound() {
  return (
    <section className="p2-wrap flex min-h-[60svh] flex-col items-center justify-center py-[var(--p2-pad-y)] text-center">
      <Rise as="p" className="text-[14px] text-[#595959]">
        Error 404
      </Rise>
      <Words as="h1" text="Page Not Found!" className="p2-h1 mt-4" />
      <Rise as="p" delay={0.15} className="mt-6 max-w-[440px] text-[16px] text-[#404040]">
        The page you are looking for has moved or does not exist. Our tours are still here.
      </Rise>
      <Rise delay={0.25} className="mt-10">
        <Btn to={href("/")}>Back to Home</Btn>
      </Rise>
    </section>
  );
}
