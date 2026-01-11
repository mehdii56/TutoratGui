import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Clock, CheckCircle2, Video, Users, TrendingUp, Award, Calendar } from "lucide-react";

export default function Home() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background font-body overflow-x-hidden">
      <Navbar />

      {/* === HERO SECTION === */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#a07a3c]">
        {/* Background Pattern Overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10"></div>
        
        {/* Hero Background Image */}
        {/* African students studying together */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('https://pixabay.com/get/g0d211333bf9805cea97481f666af8e5b6ae7ba958eb2d28e8e83957f6fa45af9870c2e0d25f84d2da935e010a0c0758af55d3a7f58614e534f1f0f0ba93dd048_1280.jpg')` }}
        ></div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full py-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left text-white"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-display leading-tight mb-6 drop-shadow-lg">
              Bienvenue sur <span className="text-primary">TutoraGu</span>
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed drop-shadow-md">
              Le service de soutien scolaire d'excellence pour la Guinée. Réalisez votre potentiel avec nos tuteurs experts.
            </p>
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-10 py-8 rounded-full shadow-[0_0_20px_rgba(179,131,47,0.5)] hover:shadow-[0_0_30px_rgba(179,131,47,0.7)] hover:-translate-y-1 transition-all"
            >
              Demander un tuteur
            </Button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:grid grid-cols-2 gap-4 h-[600px]"
          >
            <div className="space-y-4 pt-12">
               {/* African teacher helping student */}
              <img 
                src="https://pixabay.com/get/g2fb38d773abd609aa321bdb281cf70718f487172f4d848e7a130625e34bc65f624294c392a5ce506dd0c7236f4a9d567898ee219e1617f19cc1ff45244f82d7d_1280.jpg" 
                alt="Teacher helping student" 
                className="rounded-2xl shadow-2xl object-cover h-64 w-full border-4 border-white/10"
              />
              {/* Young african student smiling with books */}
              <img 
                src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Student with books" 
                className="rounded-2xl shadow-2xl object-cover h-48 w-full border-4 border-white/10"
              />
            </div>
            <div className="pt-24">
              {/* Group study session */}
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Group study" 
                className="rounded-2xl shadow-2xl object-cover h-80 w-full scale-110 -ml-6 border-4 border-white/10 z-10 relative"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* === SERVICES SECTION === */}
      <section id="services" className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold tracking-widest uppercase mb-2">Nos Services</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground">
              L'excellence à votre portée
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <GraduationCap className="w-12 h-12 text-primary" />,
                title: "Accompagnement complet",
                desc: "Un suivi personnalisé sur toute l'année scolaire pour garantir la réussite."
              },
              {
                icon: <Clock className="w-12 h-12 text-primary" />,
                title: "Soutien express",
                desc: "Des sessions intensives pour combler des lacunes spécifiques rapidement."
              },
              {
                icon: <BookOpen className="w-12 h-12 text-primary" />,
                title: "Préparation examen",
                desc: "Coaching spécialisé pour le Brevet, Baccalauréat et concours."
              }
            ].map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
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
        {/* Decorative circle */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Comment ça marche ?</h2>
            <p className="text-xl text-muted-foreground">Votre réussite en 3 étapes simples</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 -z-10 rounded-full"></div>

            {[
              { 
                step: "01", 
                title: "Remplissez le formulaire", 
                desc: "Parlez-nous de vos besoins et objectifs.",
                icon: <CheckCircle2 className="w-8 h-8 text-white" />
              },
              { 
                step: "02", 
                title: "Nous vous contactons", 
                desc: "Un conseiller pédagogique vous appelle sous 24h.",
                icon: <Users className="w-8 h-8 text-white" />
              },
              { 
                step: "03", 
                title: "Démarrez les cours", 
                desc: "Rencontrez votre tuteur et commencez à progresser.",
                icon: <Award className="w-8 h-8 text-white" />
              }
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
            <p className="text-muted-foreground mt-4 text-lg">Des solutions adaptées à chaque budget</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {[
              {
                name: "Découverte",
                hours: "4h / mois",
                price: "500.000 GNF",
                features: ["1h par semaine", "Support par email", "Bilan mensuel"],
                color: "bg-white",
                text: "text-foreground",
                btn: "bg-secondary text-white hover:bg-secondary/90",
                highlight: false
              },
              {
                name: "Réussite",
                hours: "12h / mois",
                price: "1.200.000 GNF",
                features: ["3h par semaine", "Support WhatsApp 7/7", "Bilan hebdomadaire", "Exercices personnalisés"],
                color: "bg-primary text-white",
                text: "text-white",
                btn: "bg-white text-primary hover:bg-gray-100",
                highlight: true
              },
              {
                name: "Excellence",
                hours: "20h / mois",
                price: "1.800.000 GNF",
                features: ["5h par semaine", "Support prioritaire", "Bilan à chaque cours", "Préparation intensive"],
                color: "bg-white",
                text: "text-foreground",
                btn: "bg-secondary text-white hover:bg-secondary/90",
                highlight: false
              }
            ].map((plan, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className={`
                  relative rounded-3xl p-8 shadow-2xl border
                  ${plan.highlight ? 'scale-110 z-10 border-primary shadow-primary/20' : 'border-border'}
                  ${plan.color}
                `}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                    Recommandé
                  </div>
                )}
                <h3 className={`text-2xl font-bold font-display ${plan.highlight ? 'text-white' : 'text-primary'}`}>
                  {plan.name}
                </h3>
                <div className="my-6">
                  <span className={`text-4xl font-bold ${plan.text}`}>{plan.price}</span>
                  <span className={`block text-sm opacity-80 mt-1 ${plan.text}`}>/ mois</span>
                </div>
                <div className={`text-xl font-medium mb-8 pb-8 border-b ${plan.highlight ? 'border-white/20' : 'border-gray-100'}`}>
                  {plan.hours}
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center">
                      <CheckCircle2 className={`w-5 h-5 mr-3 ${plan.highlight ? 'text-white' : 'text-primary'}`} />
                      <span className={`text-sm ${plan.text}`}>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={scrollToContact}
                  className={`w-full py-6 rounded-xl font-bold text-lg shadow-lg ${plan.btn}`}
                >
                  Souscrire
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* === DASHBOARD PREVIEW / VALUE ADD === */}
      <section className="py-24 bg-gradient-to-b from-[#a07a3c] to-[#6f4a1d] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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

          {/* Visual Dashboard Mock */}
          <motion.div 
            initial={{ rotateY: 10, opacity: 0 }}
            whileInView={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="bg-white rounded-2xl p-6 shadow-2xl text-gray-800"
          >
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <div>
                <h4 className="font-bold text-lg">Tableau de Bord Élève</h4>
                <p className="text-sm text-gray-500">Mamadou Bah - Terminale S</p>
              </div>
              <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold">MB</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-xs text-blue-600 font-bold uppercase">Moyenne Maths</p>
                <p className="text-3xl font-bold text-blue-800">16.5<span className="text-sm text-gray-400">/20</span></p>
                <div className="w-full bg-blue-200 h-2 rounded-full mt-2">
                  <div className="bg-blue-600 h-2 rounded-full w-[82%]"></div>
                </div>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <p className="text-xs text-green-600 font-bold uppercase">Cours complétés</p>
                <p className="text-3xl font-bold text-green-800">12<span className="text-sm text-gray-400">h</span></p>
                <div className="w-full bg-green-200 h-2 rounded-full mt-2">
                  <div className="bg-green-600 h-2 rounded-full w-[60%]"></div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="font-bold text-sm text-gray-600 uppercase">Prochains cours</h5>
              {[
                { subj: "Mathématiques", time: "Demain, 14:00", tutor: "Dr. Camara" },
                { subj: "Physique", time: "Mercredi, 16:00", tutor: "M. Diallo" }
              ].map((cls, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{cls.subj}</p>
                      <p className="text-xs text-gray-500">{cls.time}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium bg-white px-2 py-1 rounded border border-gray-200">{cls.tutor}</span>
                </div>
              ))}
            </div>
          </motion.div>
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
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">En savoir plus</Button>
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
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">En savoir plus</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* === CONTACT SECTION === */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-display font-bold text-foreground mb-6">Prêt à exceller ?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Remplissez le formulaire ci-contre pour une consultation gratuite. Nous analysons vos besoins et vous proposons le tuteur idéal.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Sélection rigoureuse</h4>
                    <p className="text-gray-600">Nos tuteurs sont testés et formés.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Flexibilité</h4>
                    <p className="text-gray-600">Changez de tuteur si le courant ne passe pas.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Satisfaction garantie</h4>
                    <p className="text-gray-600">Premier cours "Satisfait ou Remboursé".</p>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* === FOOTER === */}
      <footer className="bg-foreground text-white py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold font-display mb-4">Tutora<span className="text-primary">Gu</span></h3>
            <p className="text-gray-400 max-w-sm">
              Le partenaire de confiance pour la réussite scolaire en Guinée. Ensemble, construisons l'avenir de vos enfants.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Liens Rapides</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button onClick={() => scrollToSection("hero")} className="hover:text-primary">Accueil</button></li>
              <li><button onClick={() => scrollToSection("services")} className="hover:text-primary">Services</button></li>
              <li><button onClick={() => scrollToSection("pricing")} className="hover:text-primary">Tarifs</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>contact@tutoragu.com</li>
              <li>+224 6XX XX XX XX</li>
              <li>Conakry, Guinée</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} TutoraGu. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
}
