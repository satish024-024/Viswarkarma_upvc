import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Window, Door & Glass Systems in Rajahmundry | Viswakarma uPVC & Aluminium",
  description:
    "Explore example uPVC windows, aluminium sliding doors, mosquito mesh and glass railing systems custom-fabricated at our Bommuru workshop in Rajahmundry.",
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
