import { useEffect, useState } from "react";
import { subscribe } from "../lib/eventBus.js";
export default function ActivityPanel() {
const [activities, setActivities] = useState([]);
useEffect(() => {
const unsubscribe = subscribe((event) => {
setActivities((current) => [event, ...current].slice(0, 5));
});
return unsubscribe;
}, []);
return (
<section className="rounded-2xl border border-[#ded8c9] bg-[#fffdf7] p-5 dark:border-[#465247] dark:bg-[
#263329]">
<h2 className="text-xl font-bold text-[#28352b] dark:text-[#f5f0e4]">
Atividades recentes
</h2>
{activities.length === 0 ? (
<p className="mt-3 text-sm text-[#6e766b] dark:text-[#c3cbbf]">
Nenhuma atividade registrada ainda.
</p>
) : (
<ul className="mt-3 space-y-3">
{activities.map((activity) => (
<li key={activity.id} className="border-b border-[#e5dfd2] pb-2 dark:border-[#465247]">
<p className="text-sm text-[#40513e] dark:text-[#e2e8dc]">
{activity.message}
</p>
<p className="mt-1 text-xs text-[#858c80] dark:text-[#aeb8aa]">
{activity.date}
</p>
</li>
))}
</ul>
)}
</section>
);
}