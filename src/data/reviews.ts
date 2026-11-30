
export type Review = {
  name: string;
  date: string;
  sortKey: string;
  location: string;
  stars: number;
  image: string;
  initials: string;
  text: string;
};

// Alle Bewertungen werden nach dem Datum
// des begleiteten Ereignisses sortiert.
// Neueste Ereignisse stehen automatisch oben.

export const reviews: Review[] = [
  {
    name: "Nina & Kevin",
    date: "09.10.2026",
    sortKey: "2026-10-09",
    location: "Duisburg",
    stars: 5,
    image: "/images/Nina & Kev.png",
    initials: "N & K",
    text: `Wir sind so glücklich❤️ danke für die wundervolle Arbeit, die uns an unseren schönsten Tag immer wieder erinnern wird. Ihr habt Momente für die Ewigkeit geschaffen auf einem so professionellen aber 100% machbaren Level❤️`,
  },
  {
    name: "Phelina & Mert",
    date: "26.06.2026",
    sortKey: "2026-06-26",
    location: "Dortmund",
    stars: 5,
    image: "/images/Phelina & Mert .jpg",
    initials: "P & M",
    text: `Wir sind unendlich dankbar, dass Vigny unseren großen Tag so wunderschön und emotional festgehalten hat! Die Videos sind einfach traumhaft geworden und wir könnten nicht glücklicher damit sein. Durch seine lockere, lustige und gleichzeitig unglaublich professionelle Art hat er eine so angenehme Atmosphäre geschaffen, dass man sich vor der Kamera sofort wohlfühlt.

Zusammen mit seiner Freundin Julia, die unsere wunderschönen Fotos gemacht hat, sind die beiden einfach ein unglaublich tolles Team. Alles war perfekt und wir würden Vigny von Herzen jedem weiterempfehlen! 🤍`,
  },
  {
    name: "Aleyna & Güven",
    date: "20.06.2026",
    sortKey: "2026-06-20",
    location: "Dortmund",
    stars: 5,
    image: "/images/A&G.jpg.webp",
    initials: "A & G",
    text: `Wir wünschen, wir könnten mehr Sterne geben für deine Arbeit. Besser hätte man unser Verlobungsvideo nicht filmen und schneiden können. Alles daran ist perfekt. Wir sind mehr als zufrieden mit deiner Arbeit und werden dich weiterempfehlen. 🥹`,
  },
  {
    name: "Thahn & Pascal",
    date: "06.06.2026",
    sortKey: "2026-06-06",
    location: "Heinsberg-Dremmen",
    stars: 5,
    image: "",
    initials: "T & P",
    text: `Auf Vigny sind wir durch eine Instagram-Werbung aufmerksam geworden. Anschließend habe ich mir seine Website angeschaut. Besonders die Übersicht, die transparente Preisgestaltung und seine Sport-Reels haben bei mir einen positiven ersten Eindruck hinterlassen. Dadurch hatte ich schon vor dem ersten Kontakt das Gefühl, dass wir bei ihm gut aufgehoben sein würden.

Im anschließenden Zoom-Gespräch haben wir über den Ablauf und unsere Vorstellungen gesprochen. Wir haben uns von Anfang an gut aufgehoben gefühlt und die Kommunikation verlief unkompliziert, offen und zuverlässig.

Vor der Hochzeit fragte Vigny, ob er seinen Kollegen Mel mitbringen dürfe, um unseren Tag aus mehreren Perspektiven festzuhalten und ein neues Konzept auszuprobieren. Wir fanden es schön, dass er das offen angesprochen hat, und haben gerne zugestimmt.

Am Hochzeitstag waren die beiden den ganzen Tag präsent, professionell und ständig unterwegs, um die vielen kleinen und großen Momente einzufangen. Auch unseren Gästen ist aufgefallen, wie engagiert sie gearbeitet haben. Besonders gut gefallen hat uns die Idee, einzelne Gäste zu interviewen. Die Interviews verleihen dem Film eine sehr persönliche Note und lassen die Erinnerungen an den Tag noch lebendiger werden.

Als wir das fertige Video gesehen haben, waren wir sehr zufrieden. Die Bildqualität ist gestochen scharf und der Film vermittelt genau die Atmosphäre, die wir an diesem Tag erlebt haben. Besonders gefallen hat uns der Wechsel zwischen den emotionalen Momenten und der ausgelassenen Stimmung der Feier. Dadurch wirkt der Film authentisch und fängt die verschiedenen Facetten unseres Hochzeitstags wunderbar ein. Auch die unterschiedlichen Perspektiven haben uns gut gefallen und machen den Film abwechslungsreich.

Zusätzlich haben wir die Rohaufnahmen unseres Hochzeitstanzes, der Reden sowie die Glückwünsche unserer Gäste erhalten. Das ist eine schöne Ergänzung, über die wir uns sehr gefreut haben.

Vielen Dank für die angenehme Zusammenarbeit und dafür, dass ihr unseren besonderen Tag begleitet und für uns festgehalten habt. Man merkt, dass ihr eure Arbeit mit viel Leidenschaft macht. Wir sind sehr glücklich mit dem Film und freuen uns, dass wir uns damit auch in vielen Jahren noch an unseren Hochzeitstag zurückerinnern können. ❤️`,
  },
  {
    name: "Rüweyda & Eyüp",
    date: "31.05.2026",
    sortKey: "2026-05-31",
    location: "Jülich",
    stars: 5,
    image: "",
    initials: "R & E",
    text: `Du hast eine klasse, tolle Arbeit geleistet. Wirklich wow, jeder war sehr beeindruckt von deiner Arbeit. Allein der Trailer war schon der Hammer und auch der Film war wunderschön.

Ich würde dich zu 100 % weiterempfehlen. Danke, dass du an unserer Hochzeit teilgenommen hast und danke für die wunderschöne Arbeit, die du geleistet hast.

Wir sind wirklich sehr, sehr zufrieden. 🙈`,
  },
  {
    name: "Melisa & Adis",
    date: "11.04.2026",
    sortKey: "2026-04-11",
    location: "Herne",
    stars: 5,
    image: "/images/melisa-adis.webp",
    initials: "M & A",
    text: `Vigny, wir möchten uns von Herzen bei dir bedanken, dass du unsere Hochzeit vom Anfang bis zum Ende begleitet hast. Deine ruhige, professionelle und gleichzeitig sympathische Art hat uns sofort ein gutes Gefühl gegeben. Man hat gemerkt, mit wie viel Leidenschaft und Liebe du deine Arbeit machst.

Auch ein großes Dankeschön an Julia, deine Partnerin, die uns fotografisch begleitet hat. Ehrlich gesagt hätten wir nie gedacht, dass dabei so professionelle und wunderschöne Bilder entstehen. Wir waren wirklich begeistert!

Ihr beide wart nicht nur super professionell, sondern auch unglaublich angenehm und herzlich im Umgang. Genau solche Menschen wünscht man sich an so einem besonderen Tag an seiner Seite.

Vielen Dank für alles. Ihr habt unsere Hochzeit auf eine ganz besondere Weise festgehalten! ❤️`,
  },
  {
    name: "Jana & Stefan",
    date: "Sept. 2025",
    sortKey: "2025-09",
    location: "Westoverledingen",
    stars: 5,
    image: "/images/jana-stefan.jpg",
    initials: "J & S",
    text: `Wie fangen wir an... Während unserer Hochzeitsplanung haben wir erst gesagt, einen Videografen brauchen wir nicht, wir haben doch unsere Fotos und unsere Erinnerungen. Mehr daneben hätten wir nicht liegen können 😅

Unsere Hochzeit war ein unvergesslicher Tag, ABER er ist so schnell vorbei gewesen und man selber schwebt nur durch diesen Tag. Im Anschluss steht man da und denkt sich: Das war es jetzt! Lange Planung, ein wunderbarer Tag, unglaubliche Emotionen und man hofft sich für immer zu erinnern.

Und dann kam unser Hochzeitsvideo ❤️ All die Emotionen, unwiederbringbare Erinnerungen perfekt zusammengebracht. Die Tränen kullerten nur als wir uns das Video angesehen haben. Ab dem Zeitpunkt des Kennenlernens mit Vigny war er unglaublich professionell, top vorbereitet und voll mit tollen Ideen.

Wir können nur jedem empfehlen VJ Production für seine Hochzeit zu engagieren. Wir sind unglaublich froh diese Erinnerung an unseren besonderen Tag zu haben. Vielen Dank Vigny ❤️`,
  },
  {
    name: "Jasmin & José Luis",
    date: "Aug. 2024",
    sortKey: "2024-08",
    location: "Soest / Möhnesee",
    stars: 5,
    image: "/images/jasmin-jose.jpeg",
    initials: "J & J",
    text: `Wir haben 2024 geheiratet und uns ziemlich spontan für einen Videografen entschieden. Jetzt wäre es das Erste, was wir buchen würden!!! Ein Videograf wie Vigny ist unglaublich wertvoll. Das Video haben wir uns bereits unzählige Male angeschaut. Die Emotionen, die Stimmung, der ganze Tag kommt einfach nochmal ganz ganz anders rüber als auf Fotos.

Die gesamte Kommunikation, ob im Vorfeld oder im Nachgang war mit Vigny unkompliziert. Er ist super engagiert, absolut perfektionistisch und brennt für die Videografie, was sich auch daran widerspiegelte, dass wir bereits wenige Tage nach unserer Hochzeit das Video bekommen haben.

An dem Tag selbst bemerkten wir Vigny kaum. Größtenteils war er unser Schatten und fast immer dabei, aber nie störend. Für uns war es die beste Entscheidung! Jedem, der sich unsicher ist, ob ein professionelles Video notwendig ist, können wir mit auf den Weg geben: Macht es! Es ist GOLD wert!

Vigny hat ganz viele unvergessliche und emotionale Momente eingefangen, die auf Fotos niemals so rübergekommen wären. Wir danken dir von Herzen für deine tolle Arbeit ❤️`,
  },
].sort((a, b) => b.sortKey.localeCompare(a.sortKey));
