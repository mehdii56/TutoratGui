import { useEffect, useState, type FormEvent } from "react";
import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Clock, CheckCircle2, Video, Users, TrendingUp, Award, Calendar } from "lucide-react";
import { useTeacherApplication } from "@/hooks/use-teacher-application";

export default function Home() {
  const HERO_IMAGES = [
    "/images/photo1_1768162135027.jpg",
    "/images/photo2_1768162135027.jpg",
    "/images/photo3_1768162135027.jpg",
    "/images/photo4_1768162135027.jpg",
  ];

  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(id);
  }, [HERO_IMAGES.length]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const { mutateAsync: applyTeacher, isPending: isSubmittingTeacher } = useTeacherApplication();

  const handleTeacherSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      lastName: (formData.get("lastName") as string | null)?.trim() || "",
      firstName: (formData.get("firstName") as string | null)?.trim() || "",
      gender: (formData.get("gender") as string | null)?.trim() || "",
      email: (formData.get("email") as string | null)?.trim() || "",
      phone: (formData.get("phone") as string | null)?.trim() || "",
      onlineComfort: (formData.get("onlineComfort") as string | null)?.trim() || "",
      equipment: (formData.get("equipment") as string | null)?.trim() || "",
      subjects: formData.getAll("subjects").map((v) => String(v)).filter(Boolean),
      levels: formData.getAll("levels").map((v) => String(v)).filter(Boolean),
      availableDays: formData.getAll("availableDays").map((v) => String(v)).filter(Boolean),
    };

    try {
      await applyTeacher(payload);
      e.currentTarget.reset();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body overflow-x-hidden">
      <Navbar />

      {/* === HERO SECTION === */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#4da3ff]">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent z-10"></div>
        <motion.div
          key={heroIndex}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${HERO_IMAGES[heroIndex]}')`,
            filter: "contrast(1.08) saturate(1.08)",
          }}
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 items-center h-full py-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left text-white"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-display leading-tight mb-6 drop-shadow-lg">
              Bienvenue sur <span className="text-primary">TutoratGui</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed drop-shadow-md">
              Le service de soutien scolaire d'excellence pour la Guinée. Réalisez votre potentiel avec nos tuteurs experts.
            </p>
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-10 py-8 rounded-full shadow-[0_0_20px_rgba(64,158,255,0.4)] hover:shadow-[0_0_30px_rgba(64,158,255,0.6)] hover:-translate-y-1 transition-all"
            >
              Demander un tuteur
            </Button>
          </motion.div>
        </div>
      </section>

      {/* === SERVICES SECTION === */}
      <section id="services" className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold">Des parcours adaptés à chaque élève</h2>
            <p className="text-muted-foreground mt-4 text-lg">Nous couvrons l'essentiel pour progresser sereinement.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ 
              {
                title: "Soutien ciblé",
                desc: "Renforcer les notions clés et gagner en confiance sur les matières qui bloquent.",
                icon: <BookOpen className="w-10 h-10 text-primary" />,
              },
              {
                title: "Méthodologie",
                desc: "Techniques d'organisation, de révision et de prise de notes pour réussir toute l'année.",
                icon: <GraduationCap className="w-10 h-10 text-primary" />,
              },
              {
                title: "Préparation examens",
                desc: "BEPC, BAC, concours : plans d'entraînement, annales corrigées et simulations.",
                icon: <Award className="w-10 h-10 text-primary" />,
              },
              {
                title: "Flexibilité",
                desc: "Cours en ligne ou à domicile, selon vos disponibilités et votre rythme.",
                icon: <Clock className="w-10 h-10 text-primary" />,
              },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-primary/5 hover:border-primary/30 transition-all duration-300"
              >
                <div className="bg-primary/10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h4 className="text-2xl font-bold font-display mb-4 text-foreground">{service.title}</h4>
                <p className="text-muted-foreground text-lg leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === HOW IT WORKS === */}
      <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Comment ça marche ?</h2>
            <p className="text-xl text-muted-foreground">Votre réussite en 3 étapes simples</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-10 rounded-full"></div>

            {[
              { step: "01", title: "Remplissez le formulaire", desc: "Parlez-nous de vos besoins et objectifs.", icon: <CheckCircle2 className="w-8 h-8 text-white" /> },
              { step: "02", title: "Nous vous contactons", desc: "Un conseiller pédagogique vous appelle sous 24h.", icon: <Users className="w-8 h-8 text-white" /> },
              { step: "03", title: "Démarrez les cours", desc: "Rencontrez votre tuteur et commencez à progresser.", icon: <Award className="w-8 h-8 text-white" /> },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center shadow-xl shadow-primary/30 mb-8 border-4 border-white relative">
                  {item.icon}
                  <div className="absolute -top-2 -right-2 bg-accent text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground px-4">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === PRICING === */}
      <section id="pricing" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold">Nos Forfaits</h2>
            <p className="text-muted-foreground mt-4 text-lg">Choisissez le modèle qui correspond à vos besoins.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ 
              {
                name: "Forfait STANDARD",
                ideal: "Idéal pour : élèves du primaire et collège",
                features: [
                  "3 matières au choix",
                  "2h/semaine par matière",
                  "Aide aux devoirs",
                  "Révision des notions vues en classe",
                  "Groupe très réduit ou individuel",
                  "Suivi mensuel simple",
                ],
              },
              {
                name: "Forfait PREMIUM",
                ideal: "Idéal pour : collège avancé & lycée",
                features: [
                  "Tout le forfait Standard",
                  "Suivi pédagogique sur l’année scolaire",
                  "Plan de progression personnalisé",
                  "Accès à des supports numériques (PDF, exercices, vidéos)",
                  "Bilan mensuel avec les parents",
                  "Préparation aux examens",
                ],
              },
              {
                name: "Forfait ÉLITE",
                ideal: "Idéal pour : élèves ambitieux, examens nationaux, projets internationaux",
                features: [
                  "Tout le forfait Premium",
                  "Suivi académique complet et individualisé",
                  "Coaching méthodologie & organisation",
                  "Séance mensuelle avec tuteur ou pair canadien",
                  "Orientation scolaire et académique",
                  "Priorité sur les créneaux horaires",
                ],
              },
              {
                name: "Options supplémentaires",
                ideal: "Add-ons pour besoins spécifiques",
                features: [
                  "Idéales pour les élèves nécessitant une adaptation particulière",
                  "Pour des besoins spécifiques",
                ],
              },
            ].map((plan, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="rounded-3xl p-8 shadow-2xl border border-border bg-white h-full flex flex-col"
              >
                <div className="flex flex-col gap-3 mb-4">
                  <h3 className="text-2xl font-bold font-display text-primary">{plan.name}</h3>
                  <p className="text-sm font-semibold text-foreground/80">{plan.ideal}</p>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-1" />
                      <span className="text-sm text-foreground leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
                {plan.name !== "Options supplémentaires" && (
                  <Button 
                    onClick={scrollToContact}
                    className="w-full py-4 rounded-xl font-bold text-base shadow-lg bg-primary text-white hover:bg-primary/90"
                  >
                    Souscrire
                  </Button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === DASHBOARD PREVIEW / VALUE ADD === */}
      <section className="py-24 bg-gradient-to-b from-[#4da3ff] to-[#2c6eb8] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-16 items-start">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Une révolution dans le suivi scolaire</h2>
            <div className="space-y-8">
              {[
                { title: "Encadrement Personnalisé", desc: "Chaque élève est unique. Nos tuteurs adaptent leur méthode à votre profil d'apprentissage." },
                { title: "Suivi Continu", desc: "Accédez à des rapports détaillés après chaque session pour visualiser les progrès." },
                { title: "Objectifs Clairs", desc: "Nous définissons ensemble des buts atteignables et célébrons chaque victoire." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-white/80 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* === LEARNING MODES === */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold">Modes d'enseignement</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all group">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all z-10"></div>
                {/* Student with laptop */}
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Online learning" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur px-4 py-2 rounded-lg flex items-center gap-2">
                  <Video className="w-5 h-5 text-primary" />
                  <span className="font-bold text-foreground">Cours en ligne</span>
                </div>
              </div>
              <CardContent className="p-8">
                <p className="text-muted-foreground mb-6 text-lg">
                  Flexibilité totale. Apprenez depuis le confort de votre maison avec nos outils numériques interactifs. Idéal pour les emplois du temps chargés.
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all group">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all z-10"></div>
                {/* Tutor teaching student in person */}
                <img 
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="In-person learning" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur px-4 py-2 rounded-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="font-bold text-foreground">Cours en présentiel</span>
                </div>
              </div>
              <CardContent className="p-8">
                <p className="text-muted-foreground mb-6 text-lg">
                  Contact humain direct. Un tuteur se déplace chez vous ou dans un lieu convenu pour un encadrement rapproché et motivant.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* === CONTACT SECTION === */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-primary font-semibold">Parlons de votre besoin</p>
                <h2 className="text-4xl font-display font-bold">Prêt à rencontrer votre tuteur ?</h2>
                <p className="text-foreground/80 text-lg leading-relaxed">
                  Expliquez-nous vos objectifs, vos matières prioritaires et vos disponibilités. Nous vous recontactons sous 24h avec un tuteur adapté et un parcours personnalisé.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {["Réponse rapide", "Tuteurs vérifiés", "Parcours personnalisé"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-3xl shadow-xl p-6 lg:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* === TEACH WITH US === */}
      <section id="enseignants" className="py-24 bg-gradient-to-b from-[#0f172a] via-[#0f1f39] to-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-primary font-semibold">Pourquoi enseigner avec TutoratGui ?</p>
            <h2 className="text-4xl font-display font-bold">Rejoignez une communauté qui valorise ses professeurs</h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Vous choisissez vos matières, vos horaires, vos formats (en ligne ou à domicile) et travaillez avec des élèves motivés. Notre équipe vous accompagne et vous gardez le contrôle de votre rythme.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[ 
                { title: "Des élèves sans démarchage", desc: "Des demandes ciblées selon votre profil et vos disponibilités." },
                { title: "Totale flexibilité", desc: "Vous fixez vos jours, horaires et formats." },
                { title: "Impact pédagogique", desc: "Accompagnez un élève sur la durée et mesurez ses progrès." },
                { title: "Équipe à l'écoute", points: ["Aide pédagogique", "Support logistique", "Ajustement de cours"] }
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  {item.desc ? (
                    <p className="text-sm text-white/80 mt-2 leading-relaxed">{item.desc}</p>
                  ) : (
                    <ul className="mt-2 space-y-1 text-sm text-white/80 list-disc list-inside">
                      {item.points?.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-foreground rounded-3xl shadow-2xl p-8 border border-primary/10">
            <div className="mb-6 space-y-2">
              <p className="text-primary font-semibold">Rejoindre la communauté TutoratGui</p>
              <h3 className="text-3xl font-display font-bold">Formulaire enseignant</h3>
              <p className="text-muted-foreground">Partagez vos informations, on vous répond sous 24h.</p>
            </div>

            <form className="space-y-6" onSubmit={handleTeacherSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Nom *</label>
                  <input name="lastName" required className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none" placeholder="Votre nom" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Prénom *</label>
                  <input name="firstName" required className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none" placeholder="Votre prénom" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Genre</label>
                  <select name="gender" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none">
                    <option value="">Sélectionner</option>
                    <option value="F">Femme</option>
                    <option value="M">Homme</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Adresse email *</label>
                  <input name="email" required type="email" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none" placeholder="vous@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Téléphone *</label>
                  <input name="phone" required className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:outline-none" placeholder="+224..." />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Êtes-vous confortable en ligne ? *</label>
                  <div className="flex gap-4 mt-2 text-sm">
                    {['Oui', 'Non'].map((opt) => (
                      <label key={opt} className="inline-flex items-center gap-2">
                        <input type="radio" name="onlineComfort" value={opt} required className="text-primary focus:ring-primary" />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Équipement pour cours en ligne ? *</label>
                  <div className="flex gap-4 mt-2 text-sm">
                    {['Oui', 'Non'].map((opt) => (
                      <label key={opt} className="inline-flex items-center gap-2">
                        <input type="radio" name="equipment" value={opt} required className="text-primary focus:ring-primary" />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Matières enseignées *</label>
                  <div className="grid grid-cols-1 gap-2 text-sm mt-2">
                    {["Mathématique", "Physique-Chimie", "Français", "Anglais", "SVT", "Histoire-Géographie", "SES"].map((subject) => (
                      <label key={subject} className="inline-flex items-center gap-2">
                        <input type="checkbox" name="subjects" value={subject} className="text-primary focus:ring-primary" />
                        <span>{subject}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Niveaux pris en charge *</label>
                  <div className="grid grid-cols-1 gap-2 text-sm mt-2">
                    {["Primaire", "Collège", "Lycée"].map((level) => (
                      <label key={level} className="inline-flex items-center gap-2">
                        <input type="checkbox" name="levels" value={level} className="text-primary focus:ring-primary" />
                        <span>{level}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Jours disponibles *</label>
                  <div className="grid grid-cols-2 gap-2 text-sm mt-2">
                    {["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"].map((day) => (
                      <label key={day} className="inline-flex items-center gap-2">
                        <input type="checkbox" name="availableDays" value={day} className="text-primary focus:ring-primary" />
                        <span>{day}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <Button type="submit" disabled={isSubmittingTeacher} className="w-full py-4 rounded-xl font-bold text-base shadow-lg bg-primary text-white hover:bg-primary/90">
                {isSubmittingTeacher ? "Envoi..." : "Rejoindre TutoratGui"}
              </Button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-[#0f172a] text-white pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="space-y-4">
              <h3 className="text-2xl font-display font-bold">TutoratGui</h3>
              <p className="text-gray-300 leading-relaxed">
                Le service de soutien scolaire d'excellence pour la Guinée. Nous accompagnons chaque élève vers son plein potentiel avec des parcours sur mesure.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#hero" className="hover:text-white transition-colors">Accueil</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#enseignants" className="hover:text-white transition-colors">Enseignants</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-300">
                <li>contact@tutoratgui.com</li>
                <li>Conakry, Guinée</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} TutoratGui. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
