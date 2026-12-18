"use client";

import { useState } from "react";
import { Layers } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { SERVICE_GROUPS } from "@/components/services/shared";
import { FilterPills } from "@/components/ui/filter-pills";
import {
  IndexCard,
  IndexClosing,
  IndexHeader,
} from "@/components/ui/index-page";
import { Container, EASE, Highlight, SECTION_Y } from "@/components/ui/section";
import { cn } from "@/lib/utils";

// Every service once, tagged with its group, in menu order
const SERVICES = SERVICE_GROUPS.flatMap((g) =>
  g.items.map((s) => ({ ...s, group: g.id, groupLabel: g.title })),
);

export default function ServicesIndexPage() {
  const [filter, setFilter] = useState("all");
  const items =
    filter === "all" ? SERVICES : SERVICES.filter((s) => s.group === filter);

  return (
    <MotionConfig reducedMotion="user">
      <IndexHeader
        current="Services"
        icon={Layers}
        seed={19}
        title={
          <>
            Everything We Build, <Highlight>in One Place</Highlight>
          </>
        }
        intro="One engineering team for the whole job, from AI and machine learning to the cloud, data and security work that keeps those systems running."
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
            label="Filter services by group"
            value={filter}
            onChange={setFilter}
            options={[
              { id: "all", label: "All services", count: SERVICES.length },
              ...SERVICE_GROUPS.map((g) => ({
                id: g.id,
                label: g.title,
                count: g.items.length,
              })),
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
              {items.map((s) => (
                <li key={s.href}>
                  <IndexCard
                    href={s.href}
                    icon={s.icon}
                    tag={s.groupLabel}
                    title={s.label}
                    description={s.description}
                    footer="View service"
                  />
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </Container>
      </section>

      <IndexClosing
        title="Not sure which service fits?"
        text="Tell us about your project and we will point you to the right team."
        button="Tell us about your project"
      />
    </MotionConfig>
  );
}
