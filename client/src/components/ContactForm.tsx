import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send, Sparkles } from "lucide-react";
import { z } from "zod";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCreateInquiry } from "@/hooks/use-inquiries";

const formSchema = z.object({
  lastName: z.string().min(1, "Nom requis"),
  firstName: z.string().min(1, "Prénom requis"),
  gender: z.string().min(1, "Genre requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(8, "Numéro requis"),
  city: z.string().min(1, "Ville requise"),
  currentClass: z.string().min(1, "Niveau requis"),
  subject: z.string().min(1, "Au moins une matière"),
  supportType: z.string().min(1, "Format de cours requis"),
  mainObjective: z.string().min(1, "Objectif requis"),
  availableDays: z.array(z.string()).min(1, "Choisissez au moins un jour"),
  preferredTimeSlots: z.array(z.string()).min(1, "Choisissez un créneau"),
  formatPreference: z.string().min(1, "Préférence requise"),
});

type FormValues = z.infer<typeof formSchema>;

const toggleInList = (list: string[], value: string) =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

const splitCommaList = (value: string) =>
  value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean)
    .join(", ");

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { mutateAsync: createInquiry } = useCreateInquiry();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      lastName: "",
      firstName: "",
      gender: "",
      email: "",
      phone: "+224 ",
      city: "",
      currentClass: "",
      subject: "",
      supportType: "",
      mainObjective: "",
      availableDays: [],
      preferredTimeSlots: [],
      formatPreference: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    const payload = {
      ...values,
      subject: splitCommaList(values.subject),
    };

    try {
      await createInquiry(payload);
      form.reset({
        ...form.getValues(),
        phone: "+224 ",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-blue-100 bg-white p-8 shadow-xl shadow-blue-100">
      <div className="mb-6 flex flex-col gap-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          <Sparkles className="h-4 w-4" />
          <span>Formulaire élève</span>
        </div>
        <h3 className="text-2xl font-semibold text-slate-900">Dites-nous en plus sur vos besoins</h3>
        <p className="text-sm text-slate-600">
          Un conseiller pédagogique vous recontacte sous 24h pour organiser un premier échange.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700">Nom *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder=""
                      className="border-blue-100 focus-visible:border-blue-500 focus-visible:ring-blue-500"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700">Prénom *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder=""
                      className="border-blue-100 focus-visible:border-blue-500 focus-visible:ring-blue-500"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid gap-4">
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700">Genre *</FormLabel>
                  <FormControl>
                    <select
                      className="h-10 w-full rounded-md border border-blue-100 bg-white px-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={field.value}
                      onChange={field.onChange}
                    >
                      <option value="">Sélectionner</option>
                      {genderOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700">Email *</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="exemple@mail.com"
                      className="border-blue-100 focus-visible:border-blue-500 focus-visible:ring-blue-500"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700">Téléphone *</FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      <select
                        className="h-10 min-w-[100px] rounded-md border border-blue-100 bg-white px-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={field.value.match(/^\+\d+/)?.[0] || "+224"}
                        onChange={(e) => {
                          const dial = e.target.value || "";
                          const local = field.value.replace(/^\+\d+\s*/, "").trim();
                          field.onChange(`${dial} ${local}`.trim());
                        }}
                      >
                        {countryCodes.map((code) => (
                          <option key={code.value} value={code.value}>
                            {code.label}
                          </option>
                        ))}
                      </select>
                      <Input
                        placeholder="0123456789"
                        className="border-blue-100 focus-visible:border-blue-500 focus-visible:ring-blue-500"
                        value={field.value.replace(/^\+\d+\s*/, "").trim()}
                        onChange={(e) => {
                          const local = e.target.value;
                          const dial = field.value.match(/^\+\d+/)?.[0] || "+224";
                          field.onChange(`${dial} ${local}`.trim());
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700">Ville *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ex: Conakry"
                      className="border-blue-100 focus-visible:border-blue-500 focus-visible:ring-blue-500"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="currentClass"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700">Niveau scolaire *</FormLabel>
                  <FormControl>
                    <select
                      className="h-10 w-full rounded-md border border-blue-100 bg-white px-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={field.value}
                      onChange={field.onChange}
                    >
                      <option value="">Sélectionner</option>
                      {tutoringLevels.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700">Matières souhaitées *</FormLabel>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {subjectOptions.map((option) => {
                    const selected = field.value
                      ?.split(",")
                      .map((v) => v.trim())
                      .filter(Boolean) || [];
                    const isActive = selected.includes(option.value);
                    return (
                      <Button
                        key={option.value}
                        type="button"
                        variant="outline"
                        className={`justify-start border ${
                          isActive
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-blue-100 text-slate-700 hover:border-blue-300"
                        }`}
                        onClick={() => {
                          const next = toggleInList(selected, option.value);
                          field.onChange(next.join(", "));
                        }}
                      >
                        {option.label}
                      </Button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-500">Vous pouvez sélectionner plusieurs matières.</p>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="supportType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700">Type d'accompagnement *</FormLabel>
                <RadioGroup
                  className="grid gap-3 md:grid-cols-2"
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  {supportTypes.map((option) => (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 shadow-sm transition ${
                        field.value === option.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-blue-100 hover:border-blue-300"
                      }`}
                    >
                      <RadioGroupItem value={option.value} />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-slate-900">{option.label}</p>
                        <p className="text-xs text-slate-600">{option.description}</p>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="mainObjective"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700">Objectif principal *</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Ex: combler des lacunes, préparer un contrôle, prendre de l'avance..."
                    className="min-h-[90px] border-blue-100 focus-visible:border-blue-500 focus-visible:ring-blue-500"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="availableDays"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700">Jours disponibles *</FormLabel>
                <div className="flex flex-wrap gap-2">
                  {availableDays.map((day) => {
                    const isActive = field.value?.includes(day.value);
                    return (
                      <Button
                        key={day.value}
                        type="button"
                        variant="outline"
                        className={`rounded-full border ${
                          isActive
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-blue-100 text-slate-700 hover:border-blue-300"
                        }`}
                        onClick={() => field.onChange(toggleInList(field.value || [], day.value))}
                      >
                        {day.label}
                      </Button>
                    );
                  })}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferredTimeSlots"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700">Créneaux préférés *</FormLabel>
                <div className="flex flex-wrap gap-2">
                  {preferredTimeSlots.map((slot) => {
                    const isActive = field.value?.includes(slot.value);
                    return (
                      <Button
                        key={slot.value}
                        type="button"
                        variant="outline"
                        className={`rounded-full border ${
                          isActive
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-blue-100 text-slate-700 hover:border-blue-300"
                        }`}
                        onClick={() => field.onChange(toggleInList(field.value || [], slot.value))}
                      >
                        {slot.label}
                      </Button>
                    );
                  })}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="formatPreference"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-700">Préférence de format *</FormLabel>
                <RadioGroup
                  className="grid gap-3 md:grid-cols-2"
                  value={field.value}
                  onValueChange={field.onChange}
                >
                  {formatPreferences.map((option) => (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 shadow-sm transition ${
                        field.value === option.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-blue-100 hover:border-blue-300"
                      }`}
                    >
                      <RadioGroupItem value={option.value} />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-slate-900">{option.label}</p>
                        <p className="text-xs text-slate-600">{option.description}</p>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 p-4 text-white">
            <p className="text-sm font-semibold">Ce que vous obtenez</p>
            <ul className="text-sm text-blue-50">
              <li>• Une mise en relation rapide avec un enseignant adapté</li>
              <li>• Un bilan pédagogique personnalisé</li>
              <li>• Un suivi régulier des progrès</li>
            </ul>
          </div>

          <Button
            type="submit"
            className="w-full gap-2 bg-blue-600 text-white hover:bg-blue-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Envoyer ma demande
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}

const genderOptions = [
  { value: "femme", label: "Femme" },
  { value: "homme", label: "Homme" },
  { value: "autre", label: "Autre / Préfère ne pas dire" },
];

const tutoringLevels = [
  { value: "1ere-annee", label: "1ère année" },
  { value: "2eme-annee", label: "2ème année" },
  { value: "3eme-annee", label: "3ème année" },
  { value: "4eme-annee", label: "4ème année" },
  { value: "5eme-annee", label: "5ème année" },
  { value: "6eme-annee-cepe", label: "6ème année (CEPE)" },
  { value: "7eme-annee", label: "7ème année" },
  { value: "8eme-annee", label: "8ème année" },
  { value: "9eme-annee", label: "9ème année" },
  { value: "10eme-annee-bepc", label: "10ème année (BEPC)" },
  { value: "11eme-annee", label: "11ème année" },
  { value: "12eme-annee", label: "12ème année" },
  { value: "terminale-bac", label: "Terminale (BAC)" },
];

const subjectOptions = [
  { value: "maths", label: "Mathématiques" },
  { value: "physique", label: "Physique-Chimie" },
  { value: "svt", label: "SVT" },
  { value: "anglais", label: "Anglais" },
  { value: "francais", label: "Français" },
  { value: "info", label: "Informatique" },
  { value: "eco", label: "Économie" },
  { value: "philo", label: "Philosophie" },
];

const supportTypes = [
  {
    value: "soutien-regulier",
    label: "Soutien scolaire régulier",
    description: "Séances hebdomadaires pour progresser sur la durée.",
  },
  {
    value: "soutien-express",
    label: "Soutien express (devoir/TP)",
    description: "Aide ponctuelle pour un devoir ou un TP précis.",
  },
  {
    value: "soutien-examens",
    label: "Soutien examens (BEPC/BAC)",
    description: "Préparation ciblée aux épreuves finales.",
  },
  {
    value: "soutien-estival",
    label: "Soutien estival (vacances)",
    description: "Sessions d'été pour consolider et prendre de l'avance.",
  },
];

const availableDays = [
  { value: "lundi", label: "Lundi" },
  { value: "mardi", label: "Mardi" },
  { value: "mercredi", label: "Mercredi" },
  { value: "jeudi", label: "Jeudi" },
  { value: "vendredi", label: "Vendredi" },
  { value: "samedi", label: "Samedi" },
  { value: "dimanche", label: "Dimanche" },
];

const preferredTimeSlots = [
  { value: "matin", label: "Matin" },
  { value: "apres-midi", label: "Après-midi" },
  { value: "soiree", label: "Soirée" },
];

const formatPreferences = [
  {
    value: "presentiel",
    label: "Présentiel",
    description: "Cours à domicile ou en présentiel.",
  },
  {
    value: "distanciel",
    label: "Distanciel",
    description: "En visioconférence avec tableau interactif.",
  },
  {
    value: "hybride",
    label: "Hybride",
    description: "Mélange de séances en ligne et en présentiel.",
  },
];

const countryCodes = [
  { value: "+224", label: "🇬🇳 +224" },
  { value: "+33", label: "🇫🇷 +33" },
  { value: "+1", label: "🇺🇸 +1" },
  { value: "+44", label: "🇬🇧 +44" },
  { value: "+49", label: "🇩🇪 +49" },
  { value: "+39", label: "🇮🇹 +39" },
  { value: "+34", label: "🇪🇸 +34" },
  { value: "+32", label: "🇧🇪 +32" },
  { value: "+352", label: "🇱🇺 +352" },
  { value: "+41", label: "🇨🇭 +41" },
  { value: "+216", label: "🇹🇳 +216" },
  { value: "+213", label: "🇩🇿 +213" },
  { value: "+212", label: "🇲🇦 +212" },
  { value: "+221", label: "🇸🇳 +221" },
  { value: "+225", label: "🇨🇮 +225" },
  { value: "+226", label: "🇧🇫 +226" },
  { value: "+229", label: "🇧🇯 +229" },
  { value: "+230", label: "🇲🇺 +230" },
  { value: "+231", label: "🇱🇷 +231" },
  { value: "+233", label: "🇬🇭 +233" },
  { value: "+234", label: "🇳🇬 +234" },
  { value: "+237", label: "🇨🇲 +237" },
  { value: "+240", label: "🇬🇶 +240" },
  { value: "+241", label: "🇬🇦 +241" },
  { value: "+242", label: "🇨🇬 +242" },
  { value: "+243", label: "🇨🇩 +243" },
  { value: "+248", label: "🇸🇨 +248" },
  { value: "+249", label: "🇸🇩 +249" },
  { value: "+250", label: "🇷🇼 +250" },
  { value: "+251", label: "🇪🇹 +251" },
  { value: "+252", label: "🇸🇴 +252" },
  { value: "+253", label: "🇩🇯 +253" },
  { value: "+254", label: "🇰🇪 +254" },
  { value: "+255", label: "🇹🇿 +255" },
  { value: "+256", label: "🇺🇬 +256" },
  { value: "+257", label: "🇧🇮 +257" },
  { value: "+258", label: "🇲🇿 +258" },
  { value: "+260", label: "🇿🇲 +260" },
  { value: "+261", label: "🇲🇬 +261" },
  { value: "+262", label: "🇷🇪 +262" },
  { value: "+263", label: "🇿🇼 +263" },
  { value: "+264", label: "🇳🇦 +264" },
  { value: "+265", label: "🇲🇼 +265" },
  { value: "+266", label: "🇱🇸 +266" },
  { value: "+267", label: "🇧🇼 +267" },
  { value: "+268", label: "🇸🇿 +268" },
  { value: "+269", label: "🇰🇲 +269" },
  { value: "+27", label: "🇿🇦 +27" },
  { value: "+20", label: "🇪🇬 +20" },
];
