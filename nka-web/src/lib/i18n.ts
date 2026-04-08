"use client";

import { createContext, useContext } from "react";

export type Locale = "en" | "id";

export const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
}>({
  locale: "en",
  setLocale: () => {},
});

export function useLocale() {
  return useContext(LocaleContext);
}

export const content = {
  en: {
    nav: {
      home: "HOME",
      whoWeAre: "WHO WE ARE",
      business: "BUSINESS",
      partnership: "PARTNERSHIP",
      report: "REPORT",
      news: "NEWS",
      career: "CAREER",
    },
    hero: {
      welcome: "WELCOME",
      toNka: "TO NKA",
      scrollDown: "Scroll down",
    },
    whoWeAre: {
      title: "WHO\nWE ARE",
      description:
        "Founded in 2012 as a subsidiary of PT ANTAM Tbk, Nusa Karya Arindo initially operated in the provision of heavy equipment, surveying services, and mining operations as a mining contractor. In September 2022, Nusa Karya Arindo transitioned into a company engaged in nickel ore mining after receiving the transfer of a Mining Business License (IUP) from PT ANTAM Tbk.",
      readMore: "Read More",
    },
    products: {
      title: "OUR\nPRODUCT",
      items: [
        {
          name: "NICKEL ORE",
          description:
            "Nusa Karya Arindo produces high-quality nickel ore that meets international standards. Our nickel ore, with a nickel content of 1.8% or higher, is processed through environmentally responsible open-pit mining methods. As a key material for the electric vehicle battery ecosystem, our nickel supports Indonesia's downstream industrialization goals.",
        },
        {
          name: "NICKEL DERIVATIVES",
          description:
            "Beyond raw ore, Nusa Karya Arindo is committed to supporting the development of nickel derivative products essential for the electric vehicle battery industry. These include nickel matte, ferronickel, and battery-grade raw materials that contribute to Indonesia's position in the global EV supply chain.",
        },
      ],
      readMore: "Read More",
    },
    companyProfile: {
      title: "COMPANY PROFILE",
      subtitle: "NUSA KARYA\nARINDO",
    },
    news: {
      title: "NEWS",
      subtitle: "Discover our latest updates",
      viewAll: "View All",
      readMore: "Read More",
      items: [
        {
          date: "30/01/2026",
          headline:
            "Coral Transplantation — NKA Encourages Sustainable Marine Ecosystem Enrichment",
          excerpt:
            "PT Nusa Karya Arindo demonstrates its commitment to environmental stewardship through coral transplantation initiatives, investing in long-term marine ecosystem restoration as part of the company's comprehensive sustainability program in East Halmahera Regency.",
        },
        {
          date: "12/01/2026",
          headline:
            "Antam Group Conducts Disaster Relief Action for Flooding Victims",
          excerpt:
            "As part of the ANTAM Group, PT Nusa Karya Arindo actively participates in disaster relief efforts, providing essential aid and support to communities affected by flooding, reinforcing our commitment to social responsibility and community welfare.",
        },
        {
          date: "18/12/2025",
          headline:
            "PT Nusa Karya Arindo Wins Two National CSR Awards for Community Programs",
          excerpt:
            "PT Nusa Karya Arindo has been recognized at the national level with two prestigious Corporate Social Responsibility awards, honoring our impactful community development programs in education, healthcare, and economic empowerment in East Halmahera.",
        },
      ],
    },
    newsPage: {
      heroTitle: "OUR\nNEWS",
      scrollDown: "Scroll down",
      title: "NEWS",
      subtitle: "Discover our latest updates",
      viewAll: "View All",
      readMore: "Read More",
      items: [
        { date: "30/12/2025", headline: "Coral Transplantation — NKA Encourages Sustainable Marine Ecosystem Enrichment", excerpt: "PT Nusa Karya Arindo demonstrates its commitment to environmental stewardship through coral transplantation initiatives, investing in long-term marine ecosystem restoration." },
        { date: "12/01/2026", headline: "Antam Group Conducts Disaster Relief Action for Flooding Victims", excerpt: "As part of the ANTAM Group, PT Nusa Karya Arindo actively participates in disaster relief efforts, providing essential aid and support to communities affected by flooding." },
        { date: "18/12/2025", headline: "PT Nusa Karya Arindo Wins Two National CSR Awards for Community Programs", excerpt: "PT Nusa Karya Arindo has been recognized at the national level with two prestigious Corporate Social Responsibility awards." },
        { date: "05/11/2025", headline: "NKA Launches New Reforestation Program in East Halmahera", excerpt: "PT Nusa Karya Arindo initiates a large-scale reforestation program aimed at restoring degraded mining areas and promoting biodiversity conservation." },
        { date: "22/10/2025", headline: "NKA Hosts Annual Safety Excellence Awards for Mining Operations", excerpt: "PT Nusa Karya Arindo recognizes outstanding safety performance across all mining sites with its annual Safety Excellence Awards ceremony." },
        { date: "15/09/2025", headline: "Partnership with Local Universities to Develop Mining Talent Pipeline", excerpt: "PT Nusa Karya Arindo signs MoU with leading Indonesian universities to create scholarship and internship programs for mining engineering students." },
        { date: "28/08/2025", headline: "NKA Achieves Record Nickel Production in Q3 2025", excerpt: "PT Nusa Karya Arindo reports a significant milestone in nickel ore production, exceeding quarterly targets through operational efficiency improvements." },
        { date: "10/07/2025", headline: "Community Health Initiative Reaches 5,000 Beneficiaries", excerpt: "NKA's community health program provides free medical checkups and health education to over 5,000 residents in East Halmahera communities." },
        { date: "03/06/2025", headline: "NKA Implements Advanced Environmental Monitoring System", excerpt: "PT Nusa Karya Arindo deploys cutting-edge environmental monitoring technology to track air and water quality around mining operations in real-time." },
      ],
    },
    tenderPage: {
      heroTitle: "TENDER\nANNOUNCEMENT",
      scrollDown: "Scroll down",
      mainTitle: "ACTIVE\nPROCUREMENT",
      mainDescription: "NKA Industrial Systems invites strategic partners to participate in current technical tenders. All bids must adhere to the ISO 2024 compliance framework.",
      stats: { activeTenders: "24", pipelineValue: "$482.5M", pendingAwards: "12", pipelineLabel: "Global Allocation FY24", pendingLabel: "Awaiting Technical Review" },
      searchPlaceholder: "Enter Tender ID or Keyword...",
      filterLabel: "All Systems",
      tenders: [
        { id: "#NKA-24-001", title: "Heavy Equipment Procurement for Open-Pit Mining", division: "Mining Operations Division", value: "$12.4M", deadline: "15/04/2026", status: "ACTIVE" as const },
        { id: "#NKA-24-002", title: "Environmental Monitoring System Installation", division: "Environmental Management Division", value: "$3.8M", deadline: "20/04/2026", status: "ACTIVE" as const },
        { id: "#NKA-24-003", title: "Nickel Ore Processing Plant Upgrade", division: "Processing & Refinery Division", value: "$28.6M", deadline: "10/04/2026", status: "CLOSING SOON" as const },
        { id: "#NKA-24-004", title: "Port Facility Expansion and Logistics", division: "Logistics & Supply Chain Division", value: "$15.2M", deadline: "30/04/2026", status: "ACTIVE" as const },
        { id: "#NKA-24-005", title: "Safety Equipment and PPE Supply Contract", division: "Health & Safety Division", value: "$2.1M", deadline: "08/04/2026", status: "CLOSING SOON" as const },
        { id: "#NKA-24-006", title: "Geological Survey and Exploration Services", division: "Exploration Division", value: "$7.9M", deadline: "25/04/2026", status: "ACTIVE" as const },
      ],
      viewSpecifications: "View Specifications",
    },
    businessPage: {
      heroTitle: "OUR\nBUSINESS",
      scrollDown: "Scroll down",
      sectionTitle: "OUR BUSINESS",
      description1: "PT Nusa Karya Arindo (NKA) is a nickel mining company focused on open-pit mining operations with the implementation of efficient, safe, and environmentally friendly mining practices. We are committed to producing high-quality nickel ore through the best operational standards and compliance with applicable regulations in Indonesia.",
      description2: "In addition to production activities, NKA actively conducts exploration to increase resource reserves to support long-term business sustainability. In line with this, the company also implements community development and empowerment programs (PPM) as part of its commitment to creating added value for stakeholders and the surrounding environment.",
      operationAreaTitle: "OPERATION\nAREA",
      concessionTitle: "AREA\nKONSESI",
      concessionDescription: "PT NKA operates in:\n\u2022 Kabupaten Halmahera Timur\n\u2022 Province: Maluku Utara\n\u2022 Status: IUP Operasi Produksi\n\u2022 Concession area: \u00B1 20,763 hectares\n\u2022 Commodity: Nickel",
      concessionNote: "This is one of the main nickel mining areas in Indonesia (nickel belt), especially for battery needs and the downstream industry.",
      miningTitle: "MINING\nCHARACTERISTICS",
      miningPoints: [
        "Method: Open-pit mining",
        "Focus: Nickel ore production",
        "Lifecycle: Including exploration for reserve enhancement",
      ],
      operationAreas: "NKA's operation areas cover several regions:\n\u2022 Tanjung Buli\n\u2022 Sangaji Utara\n\u2022 Moronopo\n\u2022 Sangaji Tenggara\n\u2022 Sangaji Selatan",
    },
    whoWeArePage: {
      heroTitle: "WHO\nWE ARE",
      scrollDown: "Scroll down",
      historyTitle: "OUR\nHISTORY",
      historyDescription: "Discover Nusa Karya Arindo's journey through historical milestones, from our establishment to the present day.",
      readMore: "Read More",
      visionMissionTitle: "VISION AND MISSION",
      visionTitle: "OUR\nVISION",
      visionIntro: "To Become the Best Environmentally Friendly Nickel Producer in Indonesia",
      visionPoints: [
        "Consistently conduct nickel ore operations and production in a safe, effective, reliable, and environmentally responsible manner, in full compliance with all applicable laws and regulations in Indonesia.",
        "Always place environmental management and conservation as top priorities across all business activities, operations, and nickel ore production.",
        "Achieve the best occupational safety and health performance in Indonesia's nickel mining industry.",
      ],
      missionTitle: "OUR\nMISSION",
      missionPoints: [
        "Carry out environmentally responsible nickel ore mining and sales through best practices in the global mining industry.",
        "Conduct exploration activities to increase reserves and support long-term business sustainability.",
        "Deliver competitive returns and significant benefits to shareholders, the government, and society.",
        "Develop competent, globally minded human resources and foster self-reliant communities.",
      ],
      boardTitle: "OUR\nBOARD MEMBERS",
      boardDirectors: "Directors",
      boardCommissioner: "Commissioner",
      companyStructureTitle: "COMPANY\nSTRUCTURE",
      structureTabs: ["Organization Structure", "Group Structure", "Ownership Structure"],
    },
    boardMembersPage: {
      heroTitle: "BOARDS\nMEMBER",
      scrollDown: "Scroll down",
      directorsTab: "Directors",
      commissionerTab: "Commissioner",
      directorsTitle: "OUR\nDIRECTORS",
      commissionerTitle: "OUR\nCOMMISSIONER",
      directors: [
        { name: "KHAIDIR SAID", title: "President Director", image: "/images/director-1.png" },
        { name: "AGUNG ADRIANTO", title: "Operations Director", image: "/images/director-2.png" },
        { name: "DITO YULIANTO", title: "Director of Finance, Risk Management & HR", image: "/images/director-3.png" },
      ],
      commissioners: [
        { name: "WISNU DANANDI HARYANTO", title: "President Commissioner", image: "/images/commissioner-1.png" },
      ],
    },
    careerPage: {
      heroTitle: "OUR\nCAREER",
      scrollDown: "Scroll down",
      recruitmentTitle: "RECRUITMENT",
      recruitmentContent: [
        "PT NKA is committed to providing equal employment opportunities and continuously seeks talented professionals with experience in the mining industry. We invite individuals who are highly motivated, show initiative, and are passionate about making a real contribution in a dynamic work environment.",
        'If you meet these criteria, we invite you to send your resume in Adobe Acrobat (PDF) format to the email address: <strong>recruitment@pt-nka.co.id</strong>.',
        "Please note that only candidates who meet the qualifications required for available positions will be contacted. However, all applications received will be kept on file as a reference for future opportunities.",
        "We thank you for your interest and trust in joining PT NKA.",
      ],
      jobListTitle: "OPEN POSITIONS",
      jobListSubtitle: "Explore current opportunities and join our team",
      applyNow: "Apply Now",
      postedAgo: "ago",
      applicants: "applicants",
      jobTypes: { fullTime: "Full-time", contract: "Contract", partTime: "Part-time" },
      jobLevels: { entry: "Entry level", mid: "Mid-Senior level", senior: "Senior level", director: "Director" },
      locations: { onsite: "On-site", remote: "Remote", hybrid: "Hybrid" },
      jobs: [
        { title: "Mining Engineer", department: "Mining Operations", location: "Halmahera Timur, Maluku Utara", locationType: "On-site", type: "Full-time", level: "Mid-Senior level", posted: "2d", applicantCount: 48 },
        { title: "Environmental Specialist", department: "Environmental Management", location: "Halmahera Timur, Maluku Utara", locationType: "On-site", type: "Full-time", level: "Mid-Senior level", posted: "3d", applicantCount: 32 },
        { title: "Heavy Equipment Operator", department: "Mining Operations", location: "Halmahera Timur, Maluku Utara", locationType: "On-site", type: "Full-time", level: "Entry level", posted: "1w", applicantCount: 124 },
        { title: "Geologist", department: "Exploration", location: "Halmahera Timur, Maluku Utara", locationType: "On-site", type: "Full-time", level: "Mid-Senior level", posted: "4d", applicantCount: 27 },
        { title: "Finance & Accounting Manager", department: "Finance", location: "Jakarta, DKI Jakarta", locationType: "Hybrid", type: "Full-time", level: "Senior level", posted: "1w", applicantCount: 86 },
        { title: "HSE Officer", department: "Health & Safety", location: "Halmahera Timur, Maluku Utara", locationType: "On-site", type: "Full-time", level: "Entry level", posted: "5d", applicantCount: 55 },
        { title: "IT Infrastructure Specialist", department: "Information Technology", location: "Jakarta, DKI Jakarta", locationType: "Hybrid", type: "Full-time", level: "Mid-Senior level", posted: "2d", applicantCount: 41 },
        { title: "Supply Chain Coordinator", department: "Logistics & Supply Chain", location: "Halmahera Timur, Maluku Utara", locationType: "On-site", type: "Contract", level: "Mid-Senior level", posted: "6d", applicantCount: 19 },
      ],
    },
    partnershipPage: {
      heroTitle: "OUR\nPARTNERSHIP",
      scrollDown: "Scroll down",
      title: "PARTNERSHIP",
      opportunityIndex: "Opportunity Index",
      tableHeaders: { id: "ID", projectScope: "Project Scope", deadline: "Deadline", estValue: "Est. Value" },
      opportunities: [
        { id: "#NKA-24-001", title: "Ventilation Matrix Alpha", division: "Industrial Air Systems", deadline: "14 OCT 2024", value: "$12,400,000" },
        { id: "#NKA-24-042", title: "Seismic Reinforcement V2", division: "Civil Engineering", deadline: "28 OCT 2024", value: "$8,150,000" },
        { id: "#NKA-24-089", title: "Cyber-Physical Security Node", division: "Infrastructure Defense", deadline: "04 NOV 2024", value: "$22,000,000" },
      ],
      vendorStandards: "Essential Vendor Standards",
      standards: [
        { title: "ISO 9001 Compliance", description: "Verified quality management system mandatory for all tier-1 contractors." },
        { title: "Financial Stability", description: "Last 3 years of audited statements showing liquidity ratios above 1.5." },
        { title: "Legal Clearance", description: "No pending litigation or unresolved environmental citations." },
        { title: "HSE Mandate", description: "Zero-incident safety record for projects exceeding $5M value." },
      ],
      registerTitle: "REGISTER AS VENDOR",
      registerSubtitle: "Access the Resource Library",
      formLabels: { company: "Company Entity", tax: "Tax Identification", email: "Primary Email", specialization: "Industrial Specialization" },
      formPlaceholders: { company: "Full Registered Name", tax: "VAT/GST/Tax ID", email: "official@company.com", specialization: "Select Capability" },
      consent: "I consent to technical vetting and industrial data verification protocols.",
      submitButton: "Initiate Onboarding",
      resources: [
        { name: "Tender Guide v4.2", meta: "PDF - 2.4MB" },
        { name: "Annual Briefing", meta: "DEC 01" },
      ],
    },
    footer: {
      aboutTitle: "About us",
      aboutText:
        "Nusa Karya Arindo is a leading nickel mining company committed to the development of a sustainable mining industry in Indonesia.",
      addressTitle: "Address",
      addressText:
        "ANTAM Office Park, Tower B, Lt.9\nJl. TB Simatupang No.1,\nTanjung Barat, Jagakarsa,\nKota Jakarta Selatan,\nDaerah Khusus Ibukota Jakarta 12530",
      contactTitle: "Contact Info",
      phone1: "+6221 2963 4988",
      phone2: "+6221 536 1342",
      copyright: "\u00A9 Copyright 2026 Nusa Karya Arindo by EPIK",
    },
  },
  id: {
    nav: {
      home: "BERANDA",
      whoWeAre: "TENTANG KAMI",
      business: "BISNIS",
      partnership: "KEMITRAAN",
      report: "LAPORAN",
      news: "BERITA",
      career: "KARIR",
    },
    hero: {
      welcome: "SELAMAT DATANG",
      toNka: "DI NKA",
      scrollDown: "Gulir ke bawah",
    },
    whoWeAre: {
      title: "TENTANG\nKAMI",
      description:
        "Didirikan pada tahun 2012 sebagai anak perusahaan PT ANTAM Tbk, Nusa Karya Arindo awalnya bergerak dalam penyediaan alat berat, jasa survei, dan operasi pertambangan sebagai kontraktor tambang. Pada September 2022, Nusa Karya Arindo bertransformasi menjadi perusahaan yang bergerak di bidang penambangan bijih nikel setelah menerima pengalihan Izin Usaha Pertambangan (IUP) dari PT ANTAM Tbk.",
      readMore: "Selengkapnya",
    },
    products: {
      title: "PRODUK\nKAMI",
      items: [
        {
          name: "BIJIH NIKEL",
          description:
            "Nusa Karya Arindo memproduksi bijih nikel berkualitas tinggi yang memenuhi standar internasional. Bijih nikel kami, dengan kadar nikel 1,8% atau lebih tinggi, diproses melalui metode penambangan terbuka yang bertanggung jawab terhadap lingkungan. Sebagai bahan utama ekosistem baterai kendaraan listrik, nikel kami mendukung tujuan hilirisasi industri Indonesia.",
        },
        {
          name: "TURUNAN NIKEL",
          description:
            "Selain bijih mentah, Nusa Karya Arindo berkomitmen mendukung pengembangan produk turunan nikel yang penting bagi industri baterai kendaraan listrik. Produk ini meliputi nikel matte, feronikel, dan bahan baku kelas baterai yang berkontribusi pada posisi Indonesia dalam rantai pasok kendaraan listrik global.",
        },
      ],
      readMore: "Selengkapnya",
    },
    companyProfile: {
      title: "PROFIL PERUSAHAAN",
      subtitle: "NUSA KARYA\nARINDO",
    },
    news: {
      title: "BERITA",
      subtitle: "Temukan informasi terbaru kami",
      viewAll: "Lihat Semua",
      readMore: "Selengkapnya",
      items: [
        {
          date: "30/01/2026",
          headline:
            "Transplantasi Terumbu Karang — NKA Dorong Pengayaan Ekosistem Laut Berkelanjutan",
          excerpt:
            "PT Nusa Karya Arindo menunjukkan komitmennya terhadap pelestarian lingkungan melalui inisiatif transplantasi terumbu karang, berinvestasi dalam restorasi ekosistem laut jangka panjang sebagai bagian dari program keberlanjutan komprehensif perusahaan di Kabupaten Halmahera Timur.",
        },
        {
          date: "12/01/2026",
          headline:
            "Grup Antam Lakukan Aksi Tanggap Bencana untuk Korban Banjir",
          excerpt:
            "Sebagai bagian dari Grup ANTAM, PT Nusa Karya Arindo aktif berpartisipasi dalam upaya tanggap bencana, memberikan bantuan esensial dan dukungan kepada masyarakat terdampak banjir, memperkuat komitmen kami terhadap tanggung jawab sosial dan kesejahteraan masyarakat.",
        },
        {
          date: "18/12/2025",
          headline:
            "PT Nusa Karya Arindo Raih Dua Penghargaan CSR Nasional untuk Program Komunitas",
          excerpt:
            "PT Nusa Karya Arindo mendapat pengakuan di tingkat nasional dengan dua penghargaan bergengsi Tanggung Jawab Sosial Perusahaan, menghormati program pengembangan masyarakat yang berdampak di bidang pendidikan, kesehatan, dan pemberdayaan ekonomi di Halmahera Timur.",
        },
      ],
    },
    newsPage: {
      heroTitle: "BERITA\nKAMI",
      scrollDown: "Gulir ke bawah",
      title: "BERITA",
      subtitle: "Temukan informasi terbaru kami",
      viewAll: "Lihat Semua",
      readMore: "Selengkapnya",
      items: [
        { date: "30/12/2025", headline: "Transplantasi Terumbu Karang — NKA Dorong Pengayaan Ekosistem Laut Berkelanjutan", excerpt: "PT Nusa Karya Arindo menunjukkan komitmennya terhadap pelestarian lingkungan melalui inisiatif transplantasi terumbu karang, berinvestasi dalam restorasi ekosistem laut jangka panjang." },
        { date: "12/01/2026", headline: "Grup Antam Lakukan Aksi Tanggap Bencana untuk Korban Banjir", excerpt: "Sebagai bagian dari Grup ANTAM, PT Nusa Karya Arindo aktif berpartisipasi dalam upaya tanggap bencana, memberikan bantuan esensial dan dukungan kepada masyarakat terdampak banjir." },
        { date: "18/12/2025", headline: "PT Nusa Karya Arindo Raih Dua Penghargaan CSR Nasional untuk Program Komunitas", excerpt: "PT Nusa Karya Arindo mendapat pengakuan di tingkat nasional dengan dua penghargaan bergengsi Tanggung Jawab Sosial Perusahaan." },
        { date: "05/11/2025", headline: "NKA Luncurkan Program Reboisasi Baru di Halmahera Timur", excerpt: "PT Nusa Karya Arindo memulai program reboisasi skala besar yang bertujuan untuk memulihkan area tambang terdegradasi dan mempromosikan konservasi keanekaragaman hayati." },
        { date: "22/10/2025", headline: "NKA Gelar Penghargaan Keselamatan Tahunan untuk Operasi Pertambangan", excerpt: "PT Nusa Karya Arindo memberikan pengakuan atas kinerja keselamatan luar biasa di seluruh lokasi tambang melalui upacara Penghargaan Keselamatan tahunan." },
        { date: "15/09/2025", headline: "Kemitraan dengan Universitas Lokal untuk Mengembangkan Talenta Pertambangan", excerpt: "PT Nusa Karya Arindo menandatangani MoU dengan universitas terkemuka Indonesia untuk membuat program beasiswa dan magang bagi mahasiswa teknik pertambangan." },
        { date: "28/08/2025", headline: "NKA Capai Rekor Produksi Nikel di Q3 2025", excerpt: "PT Nusa Karya Arindo melaporkan pencapaian signifikan dalam produksi bijih nikel, melampaui target kuartalan melalui peningkatan efisiensi operasional." },
        { date: "10/07/2025", headline: "Inisiatif Kesehatan Masyarakat Menjangkau 5.000 Penerima Manfaat", excerpt: "Program kesehatan masyarakat NKA menyediakan pemeriksaan medis gratis dan edukasi kesehatan kepada lebih dari 5.000 penduduk di komunitas Halmahera Timur." },
        { date: "03/06/2025", headline: "NKA Implementasikan Sistem Pemantauan Lingkungan Canggih", excerpt: "PT Nusa Karya Arindo menerapkan teknologi pemantauan lingkungan mutakhir untuk melacak kualitas udara dan air di sekitar operasi pertambangan secara real-time." },
      ],
    },
    tenderPage: {
      heroTitle: "PENGUMUMAN\nTENDER",
      scrollDown: "Gulir ke bawah",
      mainTitle: "PENGADAAN\nAKTIF",
      mainDescription: "NKA Industrial Systems mengundang mitra strategis untuk berpartisipasi dalam tender teknis saat ini. Semua penawaran harus mematuhi kerangka kepatuhan ISO 2024.",
      stats: { activeTenders: "24", pipelineValue: "$482,5M", pendingAwards: "12", pipelineLabel: "Alokasi Global TA24", pendingLabel: "Menunggu Tinjauan Teknis" },
      searchPlaceholder: "Masukkan ID Tender atau Kata Kunci...",
      filterLabel: "Semua Sistem",
      tenders: [
        { id: "#NKA-24-001", title: "Pengadaan Alat Berat untuk Tambang Terbuka", division: "Divisi Operasi Pertambangan", value: "$12,4M", deadline: "15/04/2026", status: "AKTIF" as const },
        { id: "#NKA-24-002", title: "Instalasi Sistem Pemantauan Lingkungan", division: "Divisi Manajemen Lingkungan", value: "$3,8M", deadline: "20/04/2026", status: "AKTIF" as const },
        { id: "#NKA-24-003", title: "Peningkatan Pabrik Pengolahan Bijih Nikel", division: "Divisi Pengolahan & Pemurnian", value: "$28,6M", deadline: "10/04/2026", status: "SEGERA DITUTUP" as const },
        { id: "#NKA-24-004", title: "Ekspansi Fasilitas Pelabuhan dan Logistik", division: "Divisi Logistik & Rantai Pasok", value: "$15,2M", deadline: "30/04/2026", status: "AKTIF" as const },
        { id: "#NKA-24-005", title: "Kontrak Pasokan Peralatan Keselamatan dan APD", division: "Divisi Kesehatan & Keselamatan", value: "$2,1M", deadline: "08/04/2026", status: "SEGERA DITUTUP" as const },
        { id: "#NKA-24-006", title: "Jasa Survei Geologi dan Eksplorasi", division: "Divisi Eksplorasi", value: "$7,9M", deadline: "25/04/2026", status: "AKTIF" as const },
      ],
      viewSpecifications: "Lihat Spesifikasi",
    },
    businessPage: {
      heroTitle: "BISNIS\nKAMI",
      scrollDown: "Gulir ke bawah",
      sectionTitle: "BISNIS KAMI",
      description1: "PT Nusa Karya Arindo (NKA) adalah perusahaan pertambangan nikel yang berfokus pada kegiatan operasi tambang terbuka dengan penerapan praktik pertambangan yang efisien, aman, dan ramah lingkungan. Kami berkomitmen untuk menghasilkan bijih nikel berkualitas tinggi melalui standar operasional terbaik serta kepatuhan terhadap regulasi yang berlaku di Indonesia.",
      description2: "Selain kegiatan produksi, NKA secara aktif melakukan eksplorasi untuk meningkatkan cadangan sumber daya guna mendukung keberlanjutan bisnis jangka panjang. Sejalan dengan itu, perusahaan juga menjalankan program pengembangan dan pemberdayaan masyarakat (PPM) sebagai bagian dari komitmen dalam menciptakan nilai tambah bagi pemangku kepentingan dan lingkungan sekitar.",
      operationAreaTitle: "WILAYAH\nOPERASI",
      concessionTitle: "AREA\nKONSESI",
      concessionDescription: "PT NKA beroperasi di:\n\u2022 Kabupaten Halmahera Timur\n\u2022 Provinsi: Maluku Utara\n\u2022 Status: IUP Operasi Produksi\n\u2022 Luas konsesi: \u00B1 20.763 hektar\n\u2022 Komoditas: Nikel",
      concessionNote: "Ini merupakan salah satu kawasan utama pertambangan nikel di Indonesia (nickel belt), terutama untuk kebutuhan baterai dan industri hilirisasi.",
      miningTitle: "KARAKTERISTIK\nTAMBANG",
      miningPoints: [
        "Metode: Open-pit mining (tambang terbuka)",
        "Fokus: Produksi bijih nikel",
        "Lifecycle: Termasuk eksplorasi untuk peningkatan cadangan",
      ],
      operationAreas: "Wilayah operasi NKA mencakup beberapa area:\n\u2022 Tanjung Buli\n\u2022 Sangaji Utara\n\u2022 Moronopo\n\u2022 Sangaji Tenggara\n\u2022 Sangaji Selatan",
    },
    whoWeArePage: {
      heroTitle: "TENTANG\nKAMI",
      scrollDown: "Gulir ke bawah",
      historyTitle: "SEJARAH\nKAMI",
      historyDescription: "Temukan perjalanan Nusa Karya Arindo melalui tonggak sejarah, dari pendirian hingga saat ini.",
      readMore: "Selengkapnya",
      visionMissionTitle: "VISI DAN MISI",
      visionTitle: "VISI\nKAMI",
      visionIntro: "Menjadi Produsen Nikel Ramah Lingkungan Terbaik di Indonesia",
      visionPoints: [
        "Secara konsisten melaksanakan operasi dan produksi bijih nikel secara aman, efektif, andal, dan bertanggung jawab terhadap lingkungan, sepenuhnya mematuhi semua hukum dan peraturan yang berlaku di Indonesia.",
        "Selalu menempatkan pengelolaan dan konservasi lingkungan sebagai prioritas utama di seluruh kegiatan bisnis, operasi, dan produksi bijih nikel.",
        "Mencapai kinerja keselamatan dan kesehatan kerja terbaik di industri pertambangan nikel Indonesia.",
      ],
      missionTitle: "MISI\nKAMI",
      missionPoints: [
        "Melaksanakan penambangan dan penjualan bijih nikel yang bertanggung jawab lingkungan melalui praktik terbaik dalam industri pertambangan global.",
        "Melakukan kegiatan eksplorasi untuk meningkatkan cadangan dan mendukung keberlanjutan bisnis jangka panjang.",
        "Memberikan pengembalian kompetitif dan manfaat signifikan bagi pemegang saham, pemerintah, dan masyarakat.",
        "Mengembangkan sumber daya manusia yang kompeten, berwawasan global, dan membina masyarakat mandiri.",
      ],
      boardTitle: "ANGGOTA\nDEWAN KAMI",
      boardDirectors: "Direksi",
      boardCommissioner: "Komisaris",
      companyStructureTitle: "STRUKTUR\nPERUSAHAAN",
      structureTabs: ["Struktur Organisasi", "Struktur Grup", "Struktur Kepemilikan"],
    },
    boardMembersPage: {
      heroTitle: "ANGGOTA\nDEWAN",
      scrollDown: "Gulir ke bawah",
      directorsTab: "Direksi",
      commissionerTab: "Komisaris",
      directorsTitle: "DIREKSI\nKAMI",
      commissionerTitle: "KOMISARIS\nKAMI",
      directors: [
        { name: "KHAIDIR SAID", title: "Direktur Utama", image: "/images/director-1.png" },
        { name: "AGUNG ADRIANTO", title: "Direktur Operasional", image: "/images/director-2.png" },
        { name: "DITO YULIANTO", title: "Direktur Keuangan, Manajemen Resiko & SDM", image: "/images/director-3.png" },
      ],
      commissioners: [
        { name: "WISNU DANANDI HARYANTO", title: "Komisaris Utama", image: "/images/commissioner-1.png" },
      ],
    },
    careerPage: {
      heroTitle: "KARIR\nKAMI",
      scrollDown: "Gulir ke bawah",
      recruitmentTitle: "REKRUTMEN",
      recruitmentContent: [
        "PT NKA berkomitmen untuk menyediakan kesempatan kerja yang setara serta terus mencari profesional berbakat dengan pengalaman di industri pertambangan. Kami mengundang individu yang memiliki motivasi tinggi, inisiatif, serta semangat untuk memberikan kontribusi nyata dalam lingkungan kerja yang dinamis.",
        'Apabila Anda memenuhi kriteria tersebut, kami mengundang Anda untuk mengirimkan resume dalam format Adobe Acrobat (PDF) ke alamat email: <strong>recruitment@pt-nka.co.id</strong>.',
        "Perlu diperhatikan bahwa hanya kandidat yang memenuhi kualifikasi sesuai dengan kebutuhan posisi yang tersedia yang akan dihubungi. Namun demikian, seluruh lamaran yang masuk akan kami simpan sebagai referensi untuk peluang di masa mendatang.",
        "Kami mengucapkan terima kasih atas minat dan kepercayaan Anda untuk bergabung bersama PT NKA.",
      ],
      jobListTitle: "POSISI TERSEDIA",
      jobListSubtitle: "Jelajahi peluang karir dan bergabunglah bersama tim kami",
      applyNow: "Lamar Sekarang",
      postedAgo: "lalu",
      applicants: "pelamar",
      jobTypes: { fullTime: "Penuh waktu", contract: "Kontrak", partTime: "Paruh waktu" },
      jobLevels: { entry: "Tingkat pemula", mid: "Tingkat menengah-senior", senior: "Tingkat senior", director: "Direktur" },
      locations: { onsite: "Di lokasi", remote: "Jarak jauh", hybrid: "Hibrida" },
      jobs: [
        { title: "Insinyur Pertambangan", department: "Operasi Pertambangan", location: "Halmahera Timur, Maluku Utara", locationType: "Di lokasi", type: "Penuh waktu", level: "Tingkat menengah-senior", posted: "2h", applicantCount: 48 },
        { title: "Spesialis Lingkungan", department: "Manajemen Lingkungan", location: "Halmahera Timur, Maluku Utara", locationType: "Di lokasi", type: "Penuh waktu", level: "Tingkat menengah-senior", posted: "3h", applicantCount: 32 },
        { title: "Operator Alat Berat", department: "Operasi Pertambangan", location: "Halmahera Timur, Maluku Utara", locationType: "Di lokasi", type: "Penuh waktu", level: "Tingkat pemula", posted: "1m", applicantCount: 124 },
        { title: "Geolog", department: "Eksplorasi", location: "Halmahera Timur, Maluku Utara", locationType: "Di lokasi", type: "Penuh waktu", level: "Tingkat menengah-senior", posted: "4h", applicantCount: 27 },
        { title: "Manajer Keuangan & Akuntansi", department: "Keuangan", location: "Jakarta, DKI Jakarta", locationType: "Hibrida", type: "Penuh waktu", level: "Tingkat senior", posted: "1m", applicantCount: 86 },
        { title: "Petugas K3", department: "Kesehatan & Keselamatan", location: "Halmahera Timur, Maluku Utara", locationType: "Di lokasi", type: "Penuh waktu", level: "Tingkat pemula", posted: "5h", applicantCount: 55 },
        { title: "Spesialis Infrastruktur TI", department: "Teknologi Informasi", location: "Jakarta, DKI Jakarta", locationType: "Hibrida", type: "Penuh waktu", level: "Tingkat menengah-senior", posted: "2h", applicantCount: 41 },
        { title: "Koordinator Rantai Pasok", department: "Logistik & Rantai Pasok", location: "Halmahera Timur, Maluku Utara", locationType: "Di lokasi", type: "Kontrak", level: "Tingkat menengah-senior", posted: "6h", applicantCount: 19 },
      ],
    },
    partnershipPage: {
      heroTitle: "KEMITRAAN\nKAMI",
      scrollDown: "Gulir ke bawah",
      title: "KEMITRAAN",
      opportunityIndex: "Indeks Peluang",
      tableHeaders: { id: "ID", projectScope: "Lingkup Proyek", deadline: "Tenggat Waktu", estValue: "Est. Nilai" },
      opportunities: [
        { id: "#NKA-24-001", title: "Ventilation Matrix Alpha", division: "Sistem Udara Industri", deadline: "14 OKT 2024", value: "$12.400.000" },
        { id: "#NKA-24-042", title: "Seismic Reinforcement V2", division: "Teknik Sipil", deadline: "28 OKT 2024", value: "$8.150.000" },
        { id: "#NKA-24-089", title: "Cyber-Physical Security Node", division: "Pertahanan Infrastruktur", deadline: "04 NOV 2024", value: "$22.000.000" },
      ],
      vendorStandards: "Standar Vendor Penting",
      standards: [
        { title: "Kepatuhan ISO 9001", description: "Sistem manajemen mutu terverifikasi wajib untuk semua kontraktor tier-1." },
        { title: "Stabilitas Keuangan", description: "Laporan keuangan audit 3 tahun terakhir menunjukkan rasio likuiditas di atas 1,5." },
        { title: "Kelayakan Hukum", description: "Tidak ada litigasi tertunda atau pelanggaran lingkungan yang belum diselesaikan." },
        { title: "Mandat K3L", description: "Catatan keselamatan tanpa insiden untuk proyek dengan nilai melebihi $5 juta." },
      ],
      registerTitle: "DAFTAR SEBAGAI VENDOR",
      registerSubtitle: "Akses Perpustakaan Sumber Daya",
      formLabels: { company: "Entitas Perusahaan", tax: "Identifikasi Pajak", email: "Email Utama", specialization: "Spesialisasi Industri" },
      formPlaceholders: { company: "Nama Terdaftar Lengkap", tax: "NPWP/ID Pajak", email: "resmi@perusahaan.com", specialization: "Pilih Kapabilitas" },
      consent: "Saya menyetujui pemeriksaan teknis dan protokol verifikasi data industri.",
      submitButton: "Mulai Orientasi",
      resources: [
        { name: "Panduan Tender v4.2", meta: "PDF - 2.4MB" },
        { name: "Briefing Tahunan", meta: "DES 01" },
      ],
    },
    footer: {
      aboutTitle: "Tentang Kami",
      aboutText:
        "Nusa Karya Arindo adalah perusahaan pertambangan nikel terkemuka yang berkomitmen terhadap pengembangan industri pertambangan berkelanjutan di Indonesia.",
      addressTitle: "Alamat",
      addressText:
        "ANTAM Office Park, Tower B, Lt.9\nJl. TB Simatupang No.1,\nTanjung Barat, Jagakarsa,\nKota Jakarta Selatan,\nDaerah Khusus Ibukota Jakarta 12530",
      contactTitle: "Informasi Kontak",
      phone1: "+6221 2963 4988",
      phone2: "+6221 536 1342",
      copyright: "\u00A9 Hak Cipta 2026 Nusa Karya Arindo oleh EPIK",
    },
  },
} as const;
