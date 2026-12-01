import { ConditionPill } from "@/components/condition-pill";
import { conditionDescriptions } from "@/lib/listing-presentation";

export function ListingCondition({ condition }: { condition: string }) {
  return <span className="inline-flex max-w-full" title={conditionDescriptions[condition]}><ConditionPill condition={condition} /></span>;
}
