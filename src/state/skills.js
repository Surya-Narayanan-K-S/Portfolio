import { create } from "zustand";
import { groupMembers, INITIAL_TECHNOLOGY, TECHNOLOGIES, technologyIndex } from "@/config/skillsData";
export const useSkills = create((set) => ({
    selected: technologyIndex[INITIAL_TECHNOLOGY],
    group: "overview",
    hovered: -1,
    entered: false,
    // A technology that is not on the main orbit brings its whole field there with it.
    select: (index) => set((s) => (groupMembers(s.group).includes(index) ? { selected: index } : { selected: index, group: TECHNOLOGIES[index].category })),
    // Opening a field keeps the selection when it belongs there, and otherwise selects the field's first technology.
    show: (group) => set((s) => {
        const members = groupMembers(group);
        return { group, selected: members.includes(s.selected) ? s.selected : members[0] };
    }),
    hover: (index) => set((s) => (s.hovered === index ? s : { hovered: index })),
    // Only the body that is still the hovered one lets go (the pointer may already be on the next).
    unhover: (index) => set((s) => (s.hovered === index ? { hovered: -1 } : s)),
}));
