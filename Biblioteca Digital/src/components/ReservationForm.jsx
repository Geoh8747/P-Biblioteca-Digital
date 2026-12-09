import { useState } from "react";
import { emit } from "../lib/eventBus.js";
export default function ReservationForm() {
const [email, setEmail] = useState("");
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
function handleSubmit(event) {
event.preventDefault();
const cleanEmail = email.trim();
setError("");
setSuccess("");
const atIndex = cleanEmail.indexOf("@");
const dotAfterAt = cleanEmail.indexOf(".", atIndex);
if (!cleanEmail || atIndex <= 0 || dotAfterAt <= atIndex + 1 || dotAfterAt === cleanEmail.length - 1) {
setError("Digite um e-mail válido para continuar.");
return;
}
setSuccess("Solicitação registrada com sucesso!");
emit({
id: Date.now(),
message: `Reserva solicitada por ${cleanEmail}`,
date: new Date().toLocaleString("pt-BR"),
});
setEmail("");
}
return (
<section className="rounded-2xl border border-[#ded8c9] bg-[#fffdf7] p-5 dark:border-[#465247] dark:bg-[
#263329]">
<h2 className="text-xl font-bold text-[#28352b] dark:text-[#f5f0e4]">
Receba novidades
</h2>
<p className="mt-1 text-sm text-[#6e766b] dark:text-[#c3cbbf]">
Informe seu e-mail para registrar seu interesse no acervo.
</p>
<form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
<input
type="email"
value={email}
onChange={(event) => setEmail(event.target.value)}
placeholder="seuemail@exemplo.com"
aria-label="Seu e-mail"
className="min-w-0 flex-1 rounded-lg border border-[#c9c5b7] bg-white px-4 py-3 text-[#28352b]

transition placeholder:text-[#92978d] focus:border-[#40513e] dark:border-[#687967] dark:bg-[#202b23] dark:text-
white"
/>
<button
type="submit"
className="rounded-lg bg-[#b76e50] px-5 py-3 font-semibold text-white transition hover:bg-[#98583f]"
>
Enviar
</button>
</form>
{error && <p className="mt-3 text-sm text-red-700 dark:text-red-300" role="alert">{error}</p>}
{success && <p className="mt-3 text-sm text-green-700 dark:text-green-300" role="status">{success}</p>}
</section>
);
}