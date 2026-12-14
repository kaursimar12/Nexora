import type { Metadata } from "next";
import { V4Landing } from "@/components/v4/landing";

export const metadata: Metadata = {
  title: "Nexora — Where people find services, and services find people",
  description:
    "Nexora is one place to discover what you need, showcase what you offer and connect with the people and businesses who can help.",
};

export default function V5Page() {
  return <V4Landing version="5" />;
}
