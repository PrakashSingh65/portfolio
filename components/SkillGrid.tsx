"use client";

import React from "react";
import Image from "next/image";
import { ISkill } from "@/models/skill.model";
import { FALLBACK_SKILLS_BY_CATEGORY } from "@/lib/site";
import { StaggerGroup, StaggerItem } from "@/components/motion/EditorialMotion";

const CATEGORY_ORDER = [
  "frontend",
  "backend",
  "ai & agents",
  "ai",
  "database",
  "language",
  "languages",
  "tools",
  "devops",
  "other",
];

function formatCategoryLabel(raw: string): string {
  return raw
    .trim()
    .split(/\s+/)
    .map((word) => (word.length <= 2 ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

export default function SkillGrid({ skills }: { skills: ISkill[] }) {
  // Group live MongoDB skills case-insensitively
  const grouped = skills.reduce<Record<string, ISkill[]>>((acc, s) => {
    const key = (s.skillCategory || "Other").trim().toLowerCase();
    if (!acc[key]) acc[key] = [];
    acc[key].push(s);
    return acc;
  }, {});

  const categories = Object.keys(grouped).sort((a, b) => {
    const ia = CATEGORY_ORDER.indexOf(a);
    const ib = CATEGORY_ORDER.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  if (categories.length === 0) {
    return (
      <StaggerGroup
        stagger={0.07}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {FALLBACK_SKILLS_BY_CATEGORY.map((group) => (
          <StaggerItem key={group.category}>
            <div className="h-full rounded-2xl border border-[#292929] bg-[#111111] p-6 sm:p-7">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#818CF8] mb-5">
                {formatCategoryLabel(group.category)}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#292929] bg-[#171717] text-xs font-medium text-[#F2F0EB]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    );
  }

  return (
    <StaggerGroup stagger={0.08} className="space-y-10">
      {categories.map((category, groupIdx) => {
        const categorySkills = grouped[category] || [];
        if (categorySkills.length === 0) return null;

        return (
          <StaggerItem key={category}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start pb-10 border-b border-[#1e1e1e] last:border-b-0 last:pb-0">
              {/* Category Header */}
              <div className="lg:col-span-3 flex items-baseline gap-3 pt-2">
                <span className="font-mono text-[11px] text-[#818CF8]">
                  0{groupIdx + 1}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#F2F0EB]">
                  {formatCategoryLabel(category)}
                </h3>
              </div>

              {/* Technologies Grid */}
              <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {categorySkills.map((skill) => (
                  <div
                    key={skill._id || skill.skillName}
                    className="group flex items-center gap-3 rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 transition-all duration-200 hover:bg-[#171717] hover:border-[#3d3d3d]"
                  >
                    {skill.image && (
                      <div className="relative h-7 w-7 shrink-0 rounded-md bg-[#1a1a1a] border border-[#292929] p-1 overflow-hidden">
                        <Image
                          src={skill.image}
                          alt={`${skill.skillName} icon`}
                          fill
                          sizes="28px"
                          className="object-contain p-0.5"
                          unoptimized={skill.image.startsWith("http")}
                        />
                      </div>
                    )}
                    <span className="text-sm font-medium text-[#D8D5CF] group-hover:text-[#F2F0EB] transition-colors truncate">
                      {skill.skillName}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
