import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { ChevronDown } from "lucide-react";
import { dateForm, eventTypes, whatsappMessages } from "../content/siteConfig";
import { fillTemplate, formatDateBR, whatsappLink } from "../lib/whatsapp";
import { btn } from "./buttons";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Field = "date" | "type" | "guests" | "name";
type Errors = Partial<Record<Field, string>>;

interface Values {
  date: string;
  type: string;
  guests: string;
  name: string;
}

const pad = (n: number) => String(n).padStart(2, "0");
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

function validate(values: Values): Errors {
  const { errors: msg } = dateForm;
  const errors: Errors = {};

  if (!values.date) errors.date = msg.dateRequired;
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) errors.date = msg.dateRequired;
  else if (values.date < todayISO()) errors.date = msg.datePast;

  if (!eventTypes.some((type) => type.id === values.type)) errors.type = msg.typeRequired;

  const guests = Number(values.guests);
  if (!values.guests.trim()) errors.guests = msg.guestsRequired;
  else if (!Number.isInteger(guests) || guests < 1 || guests > 5000) errors.guests = msg.guestsInvalid;

  const name = values.name.trim();
  if (!name) errors.name = msg.nameRequired;
  else if (name.replace(/[^\p{L}]/gu, "").length < 2) errors.name = msg.nameInvalid;

  return errors;
}

/**
 * Formulário curto: data, tipo, convidados e nome.
 * Ao enviar, abre o WhatsApp com a mensagem pronta. O site não mostra disponibilidade.
 */
export function DateForm({ defaultType = "" }: { defaultType?: string }) {
  const id = useId();
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState<Values>({ date: "", type: defaultType, guests: "", name: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [minDate, setMinDate] = useState<string>();
  const refs = useRef<Partial<Record<Field, HTMLInputElement | HTMLSelectElement | null>>>({});

  // Só no navegador: data mínima = hoje, e ?tipo=corporativo pré-seleciona o tipo.
  useEffect(() => {
    setMinDate(todayISO());
    const fromUrl = searchParams.get("tipo");
    if (fromUrl && eventTypes.some((type) => type.id === fromUrl)) {
      setValues((current) => ({ ...current, type: fromUrl }));
    }
  }, [searchParams]);

  const update = (field: Field, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validate(next));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);

    const firstInvalid = (["date", "type", "guests", "name"] as Field[]).find((field) => found[field]);
    if (firstInvalid) {
      refs.current[firstInvalid]?.focus();
      setSentUrl(null);
      return;
    }

    const type = eventTypes.find((item) => item.id === values.type)!;
    const message = fillTemplate(whatsappMessages.dateCheck, {
      nome: values.name.trim().replace(/\s+/g, " "),
      data: formatDateBR(values.date),
      evento: type.inMessage,
      convidados: String(Number(values.guests)),
    });
    const url = whatsappLink(message);
    setSentUrl(url);
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url;
  };

  const { fields } = dateForm;
  const hasErrors = submitted && Object.keys(errors).length > 0;
  const fieldClass = (field: Field) =>
    `mt-1 block min-h-12 w-full rounded-none border-0 border-b bg-transparent px-0 text-[1.05rem] text-ink transition-colors duration-200 placeholder:text-ink-soft/60 focus:border-forest focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
      errors[field] ? "border-[#a3341f]" : "border-ink/25"
    }`;
  const labelClass = "block font-serif text-[1.05rem] italic text-gold";
  const errorText = (field: Field) =>
    errors[field] ? (
      <p id={`${id}-${field}-erro`} className="mt-2 text-sm text-[#a3341f]">
        {errors[field]}
      </p>
    ) : null;
  const aria = (field: Field) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${id}-${field}-erro` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      {hasErrors && (
        <p role="alert" className="text-sm font-semibold text-[#a3341f] sm:col-span-2">
          {dateForm.errors.summary}
        </p>
      )}

      <div>
        <label htmlFor={`${id}-date`} className={labelClass}>
          {fields.date.label}
        </label>
        <input
          ref={(el) => {
            refs.current.date = el;
          }}
          id={`${id}-date`}
          name="data"
          type="date"
          min={minDate}
          value={values.date}
          onChange={(e) => update("date", e.target.value)}
          className={fieldClass("date")}
          {...aria("date")}
        />
        {errorText("date")}
      </div>

      <div>
        <label htmlFor={`${id}-type`} className={labelClass}>
          {fields.type.label}
        </label>
        <div className="relative">
          <select
            ref={(el) => {
              refs.current.type = el;
            }}
            id={`${id}-type`}
            name="tipo"
            value={values.type}
            onChange={(e) => update("type", e.target.value)}
            className={`${fieldClass("type")} appearance-none pr-10`}
            {...aria("type")}
          >
            <option value="" disabled>
              {fields.type.placeholder}
            </option>
            {eventTypes.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" strokeWidth={1.5} className="pointer-events-none absolute right-0 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" />
        </div>
        {errorText("type")}
      </div>

      <div>
        <label htmlFor={`${id}-guests`} className={labelClass}>
          {fields.guests.label}
        </label>
        <input
          ref={(el) => {
            refs.current.guests = el;
          }}
          id={`${id}-guests`}
          name="convidados"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={fields.guests.placeholder}
          value={values.guests}
          onChange={(e) => update("guests", e.target.value.replace(/\D/g, "").slice(0, 5))}
          className={fieldClass("guests")}
          {...aria("guests")}
        />
        {errorText("guests")}
      </div>

      <div>
        <label htmlFor={`${id}-name`} className={labelClass}>
          {fields.name.label}
        </label>
        <input
          ref={(el) => {
            refs.current.name = el;
          }}
          id={`${id}-name`}
          name="nome"
          type="text"
          autoComplete="given-name"
          maxLength={60}
          placeholder={fields.name.placeholder}
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          className={fieldClass("name")}
          {...aria("name")}
        />
        {errorText("name")}
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className={`${btn.primary} mt-2 w-full`}>
          <WhatsAppIcon />
          {dateForm.submit}
        </button>
        <p className="mt-5 text-center text-[0.9rem] leading-relaxed text-ink-soft">{dateForm.note}</p>
        {sentUrl && (
          <p role="status" className="mt-3 text-center text-sm text-ink">
            {dateForm.success}{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
              {dateForm.successLink}
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
