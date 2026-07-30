import { PrismaClient, PledgeStatus } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clean existing data
  await prisma.statusUpdate.deleteMany();
  await prisma.pledge.deleteMany();
  await prisma.candidateElection.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.party.deleteMany();
  await prisma.election.deleteMany();
  await prisma.category.deleteMany();

  // ─── CATEGORIES ───────────────────────────────────────
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        slug: "economy",
        nameHt: "Ekonomi",
        nameFr: "Économie",
        nameEn: "Economy",
        icon: "trending-up",
        sortOrder: 1,
      },
    }),
    prisma.category.create({
      data: {
        slug: "security",
        nameHt: "Sekirite",
        nameFr: "Sécurité",
        nameEn: "Security",
        icon: "shield",
        sortOrder: 2,
      },
    }),
    prisma.category.create({
      data: {
        slug: "health",
        nameHt: "Sante",
        nameFr: "Santé",
        nameEn: "Health",
        icon: "heart-pulse",
        sortOrder: 3,
      },
    }),
    prisma.category.create({
      data: {
        slug: "education",
        nameHt: "Edikasyon",
        nameFr: "Éducation",
        nameEn: "Education",
        icon: "graduation-cap",
        sortOrder: 4,
      },
    }),
    prisma.category.create({
      data: {
        slug: "infrastructure",
        nameHt: "Enfrastrikti",
        nameFr: "Infrastructure",
        nameEn: "Infrastructure",
        icon: "building-2",
        sortOrder: 5,
      },
    }),
    prisma.category.create({
      data: {
        slug: "justice",
        nameHt: "Jistis",
        nameFr: "Justice",
        nameEn: "Justice",
        icon: "scale",
        sortOrder: 6,
      },
    }),
    prisma.category.create({
      data: {
        slug: "governance",
        nameHt: "Gouvènans",
        nameFr: "Gouvernance",
        nameEn: "Governance",
        icon: "landmark",
        sortOrder: 7,
      },
    }),
    prisma.category.create({
      data: {
        slug: "environment",
        nameHt: "Anviwonman",
        nameFr: "Environnement",
        nameEn: "Environment",
        icon: "leaf",
        sortOrder: 8,
      },
    }),
  ]);

  const catMap = Object.fromEntries(categories.map((c) => [c.slug, c.id]));

  // ─── ELECTIONS ─────────────────────────────────────────
  const presidential = await prisma.election.create({
    data: {
      slug: "presidential-2026",
      nameHt: "Eleksyon Prezidansyèl 2026",
      nameFr: "Élection Présidentielle 2026",
      nameEn: "2026 Presidential Election",
      type: "PRESIDENTIAL",
      firstRound: new Date("2026-08-30"),
      secondRound: new Date("2026-12-06"),
      inauguration: new Date("2027-02-07"),
      isCurrent: true,
    },
  });

  const senate = await prisma.election.create({
    data: {
      slug: "senate-2026",
      nameHt: "Eleksyon Sena 2026",
      nameFr: "Élection Sénatoriale 2026",
      nameEn: "2026 Senate Election",
      type: "SENATE",
      firstRound: new Date("2026-08-30"),
      secondRound: new Date("2026-12-06"),
      isCurrent: true,
    },
  });

  // ─── PARTIES ──────────────────────────────────────────
  const partyPHTK = await prisma.party.create({
    data: {
      slug: "phtk",
      nameHt: "Pati Ayisyen Tèt Kale",
      nameFr: "Parti Haïtien Tèt Kale",
      nameEn: "Haitian Bald Head Party",
      abbreviation: "PHTK",
      color: "#FFD700",
      descriptionHt: "Pati politik ki te fonde an 2012.",
      descriptionFr: "Parti politique fondé en 2012.",
      descriptionEn: "Political party founded in 2012.",
    },
  });

  const partyFanmi = await prisma.party.create({
    data: {
      slug: "fanmi-lavalas",
      nameHt: "Fanmi Lavalas",
      nameFr: "Famille Lavalas",
      nameEn: "Lavalas Family",
      abbreviation: "FL",
      color: "#FF4444",
      descriptionHt: "Pati politik ki te fonde pa Jean-Bertrand Aristide.",
      descriptionFr: "Parti politique fondé par Jean-Bertrand Aristide.",
      descriptionEn: "Political party founded by Jean-Bertrand Aristide.",
    },
  });

  const partyMTAI = await prisma.party.create({
    data: {
      slug: "mtai",
      nameHt: "Mouvman Twazyèm Altènativ Indepandan",
      nameFr: "Mouvement Troisième Alternative Indépendante",
      nameEn: "Third Independent Alternative Movement",
      abbreviation: "MTAI",
      color: "#2196F3",
      descriptionHt: "Mouvman politik endepandan.",
      descriptionFr: "Mouvement politique indépendant.",
      descriptionEn: "Independent political movement.",
    },
  });

  const partyPitit = await prisma.party.create({
    data: {
      slug: "pitit-desalin",
      nameHt: "Pitit Desalin",
      nameFr: "Enfants de Dessalines",
      nameEn: "Children of Dessalines",
      abbreviation: "PD",
      color: "#4CAF50",
      descriptionHt: "Pati nasyonalis ayisyen.",
      descriptionFr: "Parti nationaliste haïtien.",
      descriptionEn: "Haitian nationalist party.",
    },
  });

  // ─── CANDIDATES ───────────────────────────────────────
  const candidateA = await prisma.candidate.create({
    data: {
      slug: "jean-marc-alexandre",
      firstName: "Jean-Marc",
      lastName: "Alexandre",
      bioHt: "Ansyen minis finans ak ekspè nan devlopman ekonomik.",
      bioFr: "Ancien ministre des finances et expert en développement économique.",
      bioEn: "Former finance minister and economic development expert.",
      partyId: partyPHTK.id,
      twitter: "https://twitter.com/jmalexandre",
      elections: {
        create: {
          electionId: presidential.id,
          position: "President",
        },
      },
    },
  });

  const candidateB = await prisma.candidate.create({
    data: {
      slug: "marie-claire-duval",
      firstName: "Marie-Claire",
      lastName: "Duval",
      bioHt: "Avoka dwa moun ak aktivis sosyal.",
      bioFr: "Avocate des droits humains et activiste sociale.",
      bioEn: "Human rights lawyer and social activist.",
      partyId: partyFanmi.id,
      facebook: "https://facebook.com/mcduval",
      elections: {
        create: {
          electionId: presidential.id,
          position: "President",
        },
      },
    },
  });

  const candidateC = await prisma.candidate.create({
    data: {
      slug: "pierre-louis-saint-jean",
      firstName: "Pierre-Louis",
      lastName: "Saint-Jean",
      bioHt: "Antreprenè teknoloji ak fondatè plizyè biznis.",
      bioFr: "Entrepreneur technologique et fondateur de plusieurs entreprises.",
      bioEn: "Tech entrepreneur and founder of multiple businesses.",
      partyId: partyMTAI.id,
      website: "https://saintjean2026.ht",
      elections: {
        create: {
          electionId: presidential.id,
          position: "President",
        },
      },
    },
  });

  const candidateD = await prisma.candidate.create({
    data: {
      slug: "sophia-joseph",
      firstName: "Sophia",
      lastName: "Joseph",
      bioHt: "Pwofesè inivèsite ak espesyalis nan edikasyon.",
      bioFr: "Professeure universitaire et spécialiste en éducation.",
      bioEn: "University professor and education specialist.",
      partyId: partyPitit.id,
      instagram: "https://instagram.com/sophiajoseph",
      elections: {
        create: {
          electionId: presidential.id,
          position: "President",
        },
      },
    },
  });

  const candidateE = await prisma.candidate.create({
    data: {
      slug: "ricardo-baptiste",
      firstName: "Ricardo",
      lastName: "Baptiste",
      bioHt: "Ansyen senatè ak avoka.",
      bioFr: "Ancien sénateur et avocat.",
      bioEn: "Former senator and lawyer.",
      partyId: partyPHTK.id,
      elections: {
        create: {
          electionId: senate.id,
          position: "Senatè - Nò",
        },
      },
    },
  });

  // ─── PLEDGES ──────────────────────────────────────────
  const pledges = [
    {
      slug: "create-100000-jobs",
      candidateId: candidateA.id,
      categoryId: catMap.economy,
      titleHt: "Kreye 100,000 djòb nan 2 premye ane yo",
      titleFr: "Créer 100 000 emplois dans les 2 premières années",
      titleEn: "Create 100,000 jobs in the first 2 years",
      descriptionHt:
        "Pwomèt kreye 100,000 opòtinite travay atravè envèstisman nan manifakti ak agrikilti.",
      descriptionFr:
        "Promesse de créer 100 000 opportunités d'emploi via des investissements dans la manufacture et l'agriculture.",
      descriptionEn:
        "Promise to create 100,000 job opportunities through investments in manufacturing and agriculture.",
      dateMade: new Date("2026-04-15"),
      sourceUrl: "https://example.com/interview-alexandre-jobs",
      sourceLabel: "Entèvyou Radio Kiskeya",
      status: "NOT_YET_RATED" as PledgeStatus,
      isFeatured: true,
    },
    {
      slug: "reduce-gang-violence-50-percent",
      candidateId: candidateA.id,
      categoryId: catMap.security,
      titleHt: "Diminye vyolans gang yo 50% nan premye ane a",
      titleFr: "Réduire la violence des gangs de 50% la première année",
      titleEn: "Reduce gang violence by 50% in the first year",
      descriptionHt:
        "Plan pou deplwaye fòs sekirite espesyal nan zòn ki pi afekte yo.",
      descriptionFr:
        "Plan de déploiement de forces de sécurité spéciales dans les zones les plus touchées.",
      descriptionEn:
        "Plan to deploy special security forces in the most affected areas.",
      dateMade: new Date("2026-05-01"),
      sourceUrl: "https://example.com/alexandre-security-plan",
      sourceLabel: "Plan Sekirite Ofisyèl",
      status: "NOT_YET_RATED" as PledgeStatus,
      isFeatured: true,
    },
    {
      slug: "free-healthcare-children",
      candidateId: candidateB.id,
      categoryId: catMap.health,
      titleHt: "Swen sante gratis pou tout timoun anba 12 an",
      titleFr: "Soins de santé gratuits pour tous les enfants de moins de 12 ans",
      titleEn: "Free healthcare for all children under 12",
      descriptionHt:
        "Etabli pwogram swen sante inivèsèl pou timoun ki gen mwens pase 12 an.",
      descriptionFr:
        "Établir un programme de soins de santé universel pour les enfants de moins de 12 ans.",
      descriptionEn:
        "Establish a universal healthcare program for children under 12 years old.",
      dateMade: new Date("2026-04-20"),
      sourceUrl: "https://example.com/duval-health-plan",
      sourceLabel: "Konferans Pou Laprès",
      status: "NOT_YET_RATED" as PledgeStatus,
      isFeatured: true,
    },
    {
      slug: "build-5-new-hospitals",
      candidateId: candidateB.id,
      categoryId: catMap.health,
      titleHt: "Konstwi 5 nouvo lopital nan depatman yo",
      titleFr: "Construire 5 nouveaux hôpitaux dans les départements",
      titleEn: "Build 5 new hospitals in the departments",
      descriptionHt:
        "Konstwi lopital modèn nan Sid, Nò, Sidès, Grandans, ak Nòdwès.",
      descriptionFr:
        "Construire des hôpitaux modernes dans le Sud, le Nord, le Sud-Est, la Grand'Anse et le Nord-Ouest.",
      descriptionEn:
        "Build modern hospitals in the South, North, Southeast, Grand'Anse, and Northwest departments.",
      dateMade: new Date("2026-05-10"),
      sourceUrl: "https://example.com/duval-hospitals",
      sourceLabel: "Platfòm Kandida a",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
    {
      slug: "digital-government-services",
      candidateId: candidateC.id,
      categoryId: catMap.governance,
      titleHt: "Dijitalize tout sèvis gouvènman yo nan 3 an",
      titleFr: "Numériser tous les services gouvernementaux en 3 ans",
      titleEn: "Digitize all government services within 3 years",
      descriptionHt:
        "Kreye platfòm dijital pou tout sèvis administratif gouvènman an.",
      descriptionFr:
        "Créer une plateforme numérique pour tous les services administratifs du gouvernement.",
      descriptionEn:
        "Create a digital platform for all government administrative services.",
      dateMade: new Date("2026-04-25"),
      sourceUrl: "https://example.com/saintjean-digital",
      sourceLabel: "Diskou nan Tech Summit",
      status: "NOT_YET_RATED" as PledgeStatus,
      isFeatured: true,
    },
    {
      slug: "solar-energy-rural",
      candidateId: candidateC.id,
      categoryId: catMap.environment,
      titleHt: "Enèji solè pou 500 kominote riral",
      titleFr: "Énergie solaire pour 500 communautés rurales",
      titleEn: "Solar energy for 500 rural communities",
      descriptionHt:
        "Enstale sistèm enèji solè nan 500 kominote riral ki pa gen aksè ak elektrisite.",
      descriptionFr:
        "Installer des systèmes d'énergie solaire dans 500 communautés rurales sans accès à l'électricité.",
      descriptionEn:
        "Install solar energy systems in 500 rural communities without electricity access.",
      dateMade: new Date("2026-05-15"),
      sourceUrl: "https://example.com/saintjean-solar",
      sourceLabel: "Plan Enèji Nasyonal",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
    {
      slug: "mandatory-education-reform",
      candidateId: candidateD.id,
      categoryId: catMap.education,
      titleHt: "Refòm edikasyon obligatwa jiska 16 an",
      titleFr: "Réforme de l'éducation obligatoire jusqu'à 16 ans",
      titleEn: "Mandatory education reform up to age 16",
      descriptionHt:
        "Fè edikasyon obligatwa ak gratis pou tout timoun jiska laj 16 an.",
      descriptionFr:
        "Rendre l'éducation obligatoire et gratuite pour tous les enfants jusqu'à 16 ans.",
      descriptionEn:
        "Make education mandatory and free for all children up to age 16.",
      dateMade: new Date("2026-05-05"),
      sourceUrl: "https://example.com/joseph-education",
      sourceLabel: "Fowòm Edikasyon Nasyonal",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
    {
      slug: "repair-national-roads",
      candidateId: candidateD.id,
      categoryId: catMap.infrastructure,
      titleHt: "Repare 1,000 km wout nasyonal",
      titleFr: "Réparer 1 000 km de routes nationales",
      titleEn: "Repair 1,000 km of national roads",
      descriptionHt:
        "Repare ak modènize 1,000 kilomèt wout nasyonal nan premye manda a.",
      descriptionFr:
        "Réparer et moderniser 1 000 kilomètres de routes nationales pendant le premier mandat.",
      descriptionEn:
        "Repair and modernize 1,000 kilometers of national roads during the first term.",
      dateMade: new Date("2026-05-20"),
      sourceUrl: "https://example.com/joseph-roads",
      sourceLabel: "Plan Enfrastrikti",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
    {
      slug: "anti-corruption-tribunal",
      candidateId: candidateA.id,
      categoryId: catMap.justice,
      titleHt: "Kreye yon tribinal anti-koripsyon endepandan",
      titleFr: "Créer un tribunal anti-corruption indépendant",
      titleEn: "Create an independent anti-corruption tribunal",
      descriptionHt:
        "Etabli yon tribinal espesyal pou jije ka koripsyon avèk jij endepandan.",
      descriptionFr:
        "Établir un tribunal spécial pour juger les affaires de corruption avec des juges indépendants.",
      descriptionEn:
        "Establish a special tribunal to try corruption cases with independent judges.",
      dateMade: new Date("2026-06-01"),
      sourceUrl: "https://example.com/alexandre-anticorruption",
      sourceLabel: "Konferans Jistis",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
    {
      slug: "reform-police-nationale",
      candidateId: candidateB.id,
      categoryId: catMap.security,
      titleHt: "Refòm Polis Nasyonal Ayiti ak 10,000 nouvo ajan",
      titleFr: "Réformer la Police Nationale d'Haïti avec 10 000 nouveaux agents",
      titleEn: "Reform the Haitian National Police with 10,000 new officers",
      descriptionHt:
        "Rekrite ak fòme 10,000 nouvo ajan polis epi modènize ekipman yo.",
      descriptionFr:
        "Recruter et former 10 000 nouveaux agents de police et moderniser les équipements.",
      descriptionEn:
        "Recruit and train 10,000 new police officers and modernize equipment.",
      dateMade: new Date("2026-05-25"),
      sourceUrl: "https://example.com/duval-police-reform",
      sourceLabel: "Platfòm Sekirite",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
    {
      slug: "minimum-wage-increase",
      candidateId: candidateC.id,
      categoryId: catMap.economy,
      titleHt: "Ogmante salè minimòm 40%",
      titleFr: "Augmenter le salaire minimum de 40%",
      titleEn: "Increase minimum wage by 40%",
      descriptionHt:
        "Ogmante salè minimòm nasyonal 40% nan premye 6 mwa yo.",
      descriptionFr:
        "Augmenter le salaire minimum national de 40% dans les 6 premiers mois.",
      descriptionEn:
        "Increase the national minimum wage by 40% in the first 6 months.",
      dateMade: new Date("2026-06-10"),
      sourceUrl: "https://example.com/saintjean-wages",
      sourceLabel: "Rali Travayè yo",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
    {
      slug: "reforestation-program",
      candidateId: candidateD.id,
      categoryId: catMap.environment,
      titleHt: "Plante 10 milyon pyebwa nan 5 an",
      titleFr: "Planter 10 millions d'arbres en 5 ans",
      titleEn: "Plant 10 million trees in 5 years",
      descriptionHt:
        "Lanse yon pwogram rebwazman nasyonal pou plante 10 milyon pyebwa.",
      descriptionFr:
        "Lancer un programme national de reboisement pour planter 10 millions d'arbres.",
      descriptionEn:
        "Launch a national reforestation program to plant 10 million trees.",
      dateMade: new Date("2026-06-15"),
      sourceUrl: "https://example.com/joseph-trees",
      sourceLabel: "Jou Mondyal Anviwonman",
      status: "NOT_YET_RATED" as PledgeStatus,
    },
  ];

  for (const pledge of pledges) {
    await prisma.pledge.create({ data: pledge });
  }

  console.log("Seed completed successfully!");
  console.log(`  - ${categories.length} categories`);
  console.log(`  - 2 elections`);
  console.log(`  - 4 parties`);
  console.log(`  - 5 candidates`);
  console.log(`  - ${pledges.length} pledges`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
