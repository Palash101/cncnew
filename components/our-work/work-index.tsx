"use client";

import { useState } from "react";
import { Briefcase } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { WORK_INDEX } from "@/components/our-work/shared";
import { FilterPills } from "@/components/ui/filter-pills";
import {
  IndexCard,
  IndexClosing,
  IndexHeader,
} from "@/components/ui/index-page";
import { Container, EASE, Highlight, SECTION_Y } from "@/components/ui/section";
import { cn } from "@/lib/utils";

// Filters in the order the groups first appear: AI solutions, then each project category
const GROUPS = WORK_INDEX.reduce<
  { id: string; label: string; count: number }[]
>((list, w) => {
  const found = list.find((g) => g.id === w.group);
  if (found) found.count += 1;
  else
    list.push({
      id: w.group,
      label: w.group === "ai" ? "AI Solutions" : w.groupLabel,
      count: 1,
    });
  return list;
}, []);

export default function WorkIndexPage() {
  const [filter, setFilter] = useState("all");
  const items =
    filter === "all"
      ? WORK_INDEX
      : WORK_INDEX.filter((w) => w.group === filter);

  return (
    <MotionConfig reducedMotion="user">
      <IndexHeader
        current="Our Work"
        icon={Briefcase}
        seed={20}
        title={
          <>
            Projects <Highlight>We Have Delivered</Highlight>
          </>
        }
        intro="AI solutions and client projects across ERP, web, mobile and cloud. Each one opens into the full case study."
      />

      <section
        data-header="light"
        className={cn(
          "relative w-full bg-c-wash-25 text-c-ink",
          SECTION_Y,
          "pt-12 sm:pt-16",
        )}
      >
        <Container>
          <FilterPills
            label="Filter projects by type"
            value={filter}
            onChange={setFilter}
            options={[
              { id: "all", label: "All work", count: WORK_INDEX.length },
              ...GROUPS,
            ]}
          />

          <AnimatePresence mode="wait">
            <motion.ul
              key={filter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {items.map((w) => (
                <li key={w.href}>
                  <IndexCard
                    href={w.href}
                    icon={w.icon}
                    tag={w.groupLabel}
                    title={w.title}
                    description={w.description}
                    footer={w.result}
                  />
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </Container>
      </section>

      <IndexClosing
        title="Have a project in mind?"
        text="We reply within 24 hours."
        button="Get a quote"
      />
    </MotionConfig>
  );
}
