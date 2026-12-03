import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/site-layout";
import { generatePageMetadata } from "@/lib/metadata";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  MessageCircle,
  GraduationCap,
  TrendingUp,
  Heart,
  Home,
  Shield,
  Check,
  FileCheck,
  Scale,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Lo Que Hacemos - Programas",
  description:
    "Conoce los programas de rehabilitación de Criminon: El Camino a la Felicidad, Habilidades de Comunicación, Herramientas de Estudio y más.",
  path: "/programs",
});

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="h-6 w-6" />,
  MessageCircle: <MessageCircle className="h-6 w-6" />,
  GraduationCap: <GraduationCap className="h-6 w-6" />,
  TrendingUp: <TrendingUp className="h-6 w-6" />,
  Heart: <Heart className="h-6 w-6" />,
  Home: <Home className="h-6 w-6" />,
  Shield: <Shield className="h-6 w-6" />,
};

const courses: {
  id: string;
  title: string;
  objective: string;
  description: string;
  icon: string;
  cover?: string;
}[] = [
  {
    id: "camino-felicidad",
    title: "El Camino a la Felicidad",
    objective: "Restablecer un código moral básico y el respeto a las leyes.",
    description:
      "El estudiante analiza los 21 preceptos no religiosos del folleto homónimo. Se escribe un ensayo por cada precepto, explicando cómo violar esa norma afectó su vida pasada y cómo pretenden aplicarla en el futuro.",
    icon: "BookOpen",
    cover: "/images/covers/camino-a-la-felicidad.jpg",
  },
  {
    id: "habilidades-comunicacion",
    title: "Habilidades de Comunicación",
    objective: "Desarrollar la capacidad de interactuar con otros de forma pacífica.",
    description:
      "Se estudian los componentes del ciclo de la comunicación. Incluye rutinas de entrenamiento prácticas donde el participante practica mirar fijamente a otra persona sin reaccionar, hablar con claridad y aprender a reconocer lo que otros dicen sin alterarse.",
    icon: "MessageCircle",
    cover: "/images/covers/comunicacion.jpg",
  },
  {
    id: "herramientas-estudio",
    title: "Herramientas de Estudio",
    objective:
      "Superar las barreras del aprendizaje para facilitar la reinserción educativa o laboral.",
    description:
      'Enseña la "Tecnología de Estudio" enfocada en tres barreras principales: la falta de masa, saltarse gradientes y la palabra malentendida. El alumno aprende a usar diccionarios de forma exhaustiva.',
    icon: "GraduationCap",
    cover: "/images/covers/aprendiendo-a-aprender.jpg",
  },
  {
    id: "supresion",
    title: "Altos y Bajos en la Vida",
    objective:
      "Aprender a detectar y neutralizar relaciones interpersonales destructivas.",
    description:
      "Define los conceptos de Personalidad Antisocial y Personalidad Social. El estudiante evalúa a las personas de su pasado para entender quiénes influyeron negativamente en sus actos delictivos.",
    icon: "TrendingUp",
    cover: "/images/covers/altibajos.jpg",
  },
  {
    id: "valores-integridad",
    title: "Valores e Integridad Personal",
    objective:
      "Aliviar la culpa y lograr que el recluso asuma la responsabilidad total de sus delitos.",
    description:
      "Introduce los conceptos de Overs (actos dañinos) y Withholds (ocultar activamente esos actos). El participante escribe una confesión detallada de sus transgresiones pasadas.",
    icon: "Heart",
    cover: "/images/covers/valores-personales-integridad.jpg",
  },
  {
    id: "condiciones-vida",
    title: "Mejorando las Condiciones de Vida",
    objective:
      "Brindar herramientas exactas para resolver problemas económicos, familiares o éticos.",
    description:
      "Introduce las Fórmulas de las Condiciones, pasos secuenciales asignados a diferentes estados de la vida. El estudiante identifica en qué nivel se encuentra un área específica y aplica los pasos correspondientes.",
    icon: "Home",
    cover: "/images/covers/como-mejorar-las-condiciones-en-la-vida.jpg",
  },
  {
    id: "superando-adiccion",
    title: "Superando la Adicción",
    objective:
      "Comprender el impacto mental de los estupefacientes para evitar recaídas.",
    description:
      "Explica la teoría de que los residuos de las drogas se alojan en los tejidos grasos del cuerpo durante años, nublando la mente y detonando deseos de consumir. Es un componente teórico que complementa los cursos anteriores.",
    icon: "Shield",
    cover: "/images/covers/como-vencer-las-adicciones.jpg",
  },
];

const extramurosPurpose = [
  "Fortalecer habilidades para la vida.",
  "Promover la responsabilidad personal.",
  "Mejorar la comunicación y las relaciones familiares.",
  "Apoyar la reintegración laboral, educativa y comunitaria.",
  "Contribuir a la prevención de la reincidencia.",
];

const extramurosEvidence = [
  "Certificado de participación.",
  "Registro de asistencia.",
  "Informe de avance.",
  "Evidencia de cumplimiento de compromisos.",
  "Plan individual de acompañamiento.",
  "Documentación de actividades realizadas.",
];

const extramurosLaws = [
  {
    law: "Ley 65 de 1993",
    text: "El tratamiento penitenciario debe realizarse conforme a la dignidad humana y a las necesidades particulares de cada persona. Se verifica mediante educación, instrucción, trabajo, actividades culturales, recreativas, deportivas y relaciones familiares.",
  },
  {
    law: "Ley 906 de 2004",
    text: "El artículo 471 permite que el condenado acompañe su solicitud de libertad condicional con documentos que prueben los requisitos exigidos en el Código Penal.",
  },
  {
    law: "Ley 1709 de 2014",
    text: "La ley fortalece el enfoque de resocialización y reintegración social. El artículo 64 establece que el juez debe valorar el adecuado desempeño y comportamiento durante el tratamiento penitenciario.",
  },
  {
    law: "Ley 599 de 2000",
    text: "Regula la libertad condicional en los artículos 64 a 66.",
  },
];

const extramurosSteps = [
  {
    title: "Entrevista inicial",
    text: "Conocemos la situación del cliente, sus necesidades y su disposición para participar.",
  },
  {
    title: "Plan individual",
    text: "Definimos metas, actividades, compromisos y tiempos de acompañamiento.",
  },
  {
    title: "Acompañamiento",
    text: "Desarrollamos talleres, sesiones y actividades orientadas a habilidades para la vida, responsabilidad y reintegración.",
  },
  {
    title: "Evidencia documental",
    text: "Entregamos certificados, informes de avance y registros de participación, previa autorización del beneficiario.",
  },
  {
    title: "Apoyo a la defensa",
    text: "El abogado decide si presenta o no la evidencia ante el juez. Criminon no interviene en la estrategia de defensa ni garantiza resultados.",
  },
];

const extramurosCommitments = [
  "No emite conceptos jurídicos.",
  "No garantiza libertad condicional ni beneficios.",
  "No reemplaza los informes oficiales del centro de reclusión.",
  "No comparte información sin autorización del participante.",
  "Respeta la decisión final del juez de ejecución de penas y medidas de seguridad.",
];

export default function ProgramsPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative h-[350px]">
        <Image
          src="/images/team/group-ceremony.webp"
          alt="Ceremonia Criminon"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1B3A5C]/80" />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Lo Que Hacemos</h1>
            <p className="text-lg text-stone-200">
              Programas de rehabilitación basados en más de 50 años de experiencia
              internacional.
            </p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section id="adultos" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1B3A5C] mb-4">
              Programas para Adultos
            </h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Cada curso utiliza materiales específicos para modificar la conducta del
              estudiante mediante lecturas, ensayos y ejercicios prácticos.
            </p>
          </div>

          <div className="space-y-8">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="w-full md:w-64 bg-[#1B3A5C] flex items-center justify-center p-6 md:p-8">
                      {course.cover ? (
                        <Image
                          src={course.cover}
                          alt={`Portada del curso ${course.title}`}
                          width={400}
                          height={560}
                          sizes="(min-width: 768px) 16rem, 40vw"
                          className="w-36 md:w-full h-auto rounded-md shadow-2xl"
                        />
                      ) : (
                        <div className="text-center text-white">
                          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                            {iconMap[course.icon]}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 p-6 md:p-8">
                      <h3 className="text-xl font-bold text-[#1B3A5C] mb-2">
                        {course.title}
                      </h3>
                      <p className="text-[#E8734A] font-medium text-sm mb-3">
                        {course.objective}
                      </p>
                      <p className="text-stone-600 mb-4">{course.description}</p>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/courses#${course.id}`}>Más Información</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Programa extramuros */}
      <section id="extramuros" className="py-20 bg-stone-50 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Encabezado */}
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B3A5C] mb-3">
                Criminon Extramuros
              </h2>
              <p className="text-[#E8734A] font-semibold text-lg">
                Para abogados penalistas y defensores públicos
              </p>
            </div>

            <blockquote className="mt-8 mx-auto max-w-3xl border-l-4 border-[#E8734A] bg-white p-6 md:p-8 rounded-r-lg shadow-sm">
              <p className="text-lg md:text-xl italic text-stone-700 leading-relaxed">
                “La evidencia de un proceso de rehabilitación puede marcar la
                diferencia en la presentación de un caso.”
              </p>
            </blockquote>

            <p className="mt-8 text-center text-stone-600 leading-relaxed max-w-3xl mx-auto">
              Criminon Extramuros acompaña a personas que se encuentran fuera del
              centro de reclusión y requieren fortalecer su proceso de rehabilitación,
              responsabilidad y preparación para la vida en libertad.
            </p>

            <div className="mt-14 space-y-12">
              {/* Propósito y valor */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 md:p-8">
                  <h3 className="text-xl font-bold text-[#1B3A5C] mb-5">
                    Nuestro propósito
                  </h3>
                  <ul className="space-y-3">
                    {extramurosPurpose.map((item) => (
                      <li key={item} className="flex gap-3 text-stone-600">
                        <Check className="h-5 w-5 text-[#E8734A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 md:p-8">
                  <h3 className="text-xl font-bold text-[#1B3A5C] mb-4">
                    ¿Por qué puede ayudar a su cliente?
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    Cuando una persona participa de manera sostenida en un proceso de
                    rehabilitación, puede generar evidencia concreta de compromiso,
                    evolución y preparación para la reintegración.
                  </p>
                </div>
              </div>

              {/* Aportes */}
              <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 md:p-8">
                <h3 className="text-xl font-bold text-[#1B3A5C] mb-5">
                  Criminon puede aportar
                </h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {extramurosEvidence.map((item) => (
                    <li key={item} className="flex gap-3 text-stone-600">
                      <FileCheck className="h-5 w-5 text-[#E8734A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-stone-600 leading-relaxed">
                  Criminon Extramuros puede ser una herramienta complementaria para
                  demostrar que el cliente no solo solicita un beneficio, sino que está
                  realizando acciones concretas para transformar su conducta.
                </p>
                <p className="mt-5 rounded-lg border-l-4 border-[#1B3A5C] bg-[#1B3A5C]/5 p-4 text-sm text-stone-700">
                  <strong className="text-[#1B3A5C]">
                    No garantizamos beneficios judiciales.
                  </strong>{" "}
                  Aportamos evidencia verificable de participación y avance.
                </p>
              </div>

              {/* Marco jurídico */}
              <div>
                <div className="text-center max-w-3xl mx-auto mb-8">
                  <h3 className="text-2xl font-bold text-[#1B3A5C] mb-3">
                    Marco jurídico colombiano
                  </h3>
                  <p className="text-stone-600">
                    La intervención de Criminon se enmarca en la política colombiana de
                    resocialización, rehabilitación y reintegración social.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {extramurosLaws.map((item) => (
                    <div
                      key={item.law}
                      className="bg-white rounded-lg border border-stone-200 p-5"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Scale className="h-4 w-4 text-[#E8734A]" />
                        <h4 className="font-bold text-[#1B3A5C]">{item.law}</h4>
                      </div>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cómo trabajamos */}
              <div>
                <h3 className="text-2xl font-bold text-[#1B3A5C] mb-8 text-center">
                  Cómo trabajamos con abogados
                </h3>
                <ol className="grid md:grid-cols-2 gap-4">
                  {extramurosSteps.map((step, i) => (
                    <li
                      key={step.title}
                      className="bg-white rounded-lg border border-stone-200 p-5 flex gap-4"
                    >
                      <span className="w-9 h-9 shrink-0 rounded-full bg-[#1B3A5C] text-white text-sm font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                      <div>
                        <h4 className="font-bold text-[#1B3A5C] mb-1">
                          {step.title}
                        </h4>
                        <p className="text-sm text-stone-600 leading-relaxed">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Compromiso */}
              <div className="bg-[#1B3A5C] rounded-xl p-6 md:p-8 text-white">
                <h3 className="text-xl font-bold mb-3">Nuestro compromiso</h3>
                <p className="text-stone-200 leading-relaxed mb-5">
                  Criminon Extramuros trabaja con transparencia, confidencialidad y
                  respeto por las competencias del sistema de justicia.
                </p>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {extramurosCommitments.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-stone-200">
                      <ShieldCheck className="h-4 w-4 text-[#E8734A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="text-center">
                <Button variant="accent" size="lg" asChild>
                  <Link href="/contact">Solicitar información</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#E8734A]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Interesado en Nuestros Programas?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Solicita un curso para tu institución o centro penitenciario. Nuestro equipo
            se pondrá en contacto contigo.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/courses/request">Solicitar un Curso</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
