import { getPayload } from 'payload'
import config from './payload.config'

async function seed() {
  const payload = await getPayload({ config })

  console.log('🌱 Seeding NKA CMS...')

  // 1. Create admin user
  try {
    await payload.create({
      collection: 'users',
      data: {
        email: process.env.SEED_ADMIN_EMAIL || 'admin@pt-nka.co.id',
        password: process.env.SEED_ADMIN_PASSWORD || 'admin123',
        name: 'NKA Admin',
        role: 'admin',
      },
    })
    console.log('✅ Admin user created')
  } catch {
    console.log('ℹ️  Admin user already exists')
  }

  // 2. Seed Navigation global
  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items: [
        { label: 'HOME', href: '/' },
        { label: 'WHO WE ARE', href: '/who-we-are', children: [
          { label: 'History', href: '/who-we-are#history' },
          { label: 'Vision & Mission', href: '/who-we-are#vision-mission' },
          { label: 'Board Members', href: '/board-members' },
        ]},
        { label: 'BUSINESS', href: '/business' },
        { label: 'PARTNERSHIP', href: '/partnership' },
        { label: 'REPORT', href: '#' },
        { label: 'NEWS', href: '/news', children: [
          { label: 'News', href: '/news' },
          { label: 'Tender', href: '/news/tender' },
        ]},
        { label: 'CAREER', href: '/career' },
      ],
    },
    locale: 'en',
  })
  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      items: [
        { label: 'BERANDA', href: '/' },
        { label: 'TENTANG KAMI', href: '/who-we-are', children: [
          { label: 'Sejarah', href: '/who-we-are#history' },
          { label: 'Visi & Misi', href: '/who-we-are#vision-mission' },
          { label: 'Anggota Dewan', href: '/board-members' },
        ]},
        { label: 'BISNIS', href: '/business' },
        { label: 'KEMITRAAN', href: '/partnership' },
        { label: 'LAPORAN', href: '#' },
        { label: 'BERITA', href: '/news', children: [
          { label: 'Berita', href: '/news' },
          { label: 'Tender', href: '/news/tender' },
        ]},
        { label: 'KARIR', href: '/career' },
      ],
    },
    locale: 'id',
  })
  console.log('✅ Navigation seeded')

  // 3. Seed Site Settings global
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Nusa Karya Arindo',
      siteDescription: 'A leading nickel mining company committed to sustainable mining in Indonesia.',
      contact: {
        phone1: '+6221 2963 4988',
        phone2: '+6221 536 1342',
        email: 'info@pt-nka.co.id',
      },
      address: 'ANTAM Office Park, Tower B, Lt.9\nJl. TB Simatupang No.1,\nTanjung Barat, Jagakarsa,\nKota Jakarta Selatan,\nDaerah Khusus Ibukota Jakarta 12530',
    },
    locale: 'en',
  })
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteDescription: 'Perusahaan pertambangan nikel terkemuka yang berkomitmen terhadap pertambangan berkelanjutan di Indonesia.',
    },
    locale: 'id',
  })
  console.log('✅ Site Settings seeded')

  // 4. Seed Footer global
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      aboutTitle: 'About us',
      aboutText: 'Nusa Karya Arindo is a leading nickel mining company committed to the development of a sustainable mining industry in Indonesia.',
      addressTitle: 'Address',
      addressText: 'ANTAM Office Park, Tower B, Lt.9\nJl. TB Simatupang No.1,\nTanjung Barat, Jagakarsa,\nKota Jakarta Selatan,\nDaerah Khusus Ibukota Jakarta 12530',
      contactTitle: 'Contact Info',
      copyright: '© Copyright 2026 Nusa Karya Arindo by EPIK',
    },
    locale: 'en',
  })
  await payload.updateGlobal({
    slug: 'footer',
    data: {
      aboutTitle: 'Tentang Kami',
      aboutText: 'Nusa Karya Arindo adalah perusahaan pertambangan nikel terkemuka yang berkomitmen terhadap pengembangan industri pertambangan berkelanjutan di Indonesia.',
      addressTitle: 'Alamat',
      addressText: 'ANTAM Office Park, Tower B, Lt.9\nJl. TB Simatupang No.1,\nTanjung Barat, Jagakarsa,\nKota Jakarta Selatan,\nDaerah Khusus Ibukota Jakarta 12530',
      contactTitle: 'Informasi Kontak',
      copyright: '© Hak Cipta 2026 Nusa Karya Arindo oleh EPIK',
    },
    locale: 'id',
  })
  console.log('✅ Footer seeded')

  // 5. Seed News articles
  const newsItemsEN = [
    { date: '2026-01-30', headline: 'Coral Transplantation — NKA Encourages Sustainable Marine Ecosystem Enrichment', excerpt: 'PT Nusa Karya Arindo demonstrates its commitment to environmental stewardship through coral transplantation initiatives, investing in long-term marine ecosystem restoration.' },
    { date: '2026-01-12', headline: 'Antam Group Conducts Disaster Relief Action for Flooding Victims', excerpt: 'As part of the ANTAM Group, PT Nusa Karya Arindo actively participates in disaster relief efforts, providing essential aid and support to communities affected by flooding.' },
    { date: '2025-12-18', headline: 'PT Nusa Karya Arindo Wins Two National CSR Awards for Community Programs', excerpt: 'PT Nusa Karya Arindo has been recognized at the national level with two prestigious Corporate Social Responsibility awards.' },
    { date: '2025-11-05', headline: 'NKA Launches New Reforestation Program in East Halmahera', excerpt: 'PT Nusa Karya Arindo initiates a large-scale reforestation program aimed at restoring degraded mining areas and promoting biodiversity conservation.' },
    { date: '2025-10-22', headline: 'NKA Hosts Annual Safety Excellence Awards for Mining Operations', excerpt: 'PT Nusa Karya Arindo recognizes outstanding safety performance across all mining sites with its annual Safety Excellence Awards ceremony.' },
    { date: '2025-09-15', headline: 'Partnership with Local Universities to Develop Mining Talent Pipeline', excerpt: 'PT Nusa Karya Arindo signs MoU with leading Indonesian universities to create scholarship and internship programs for mining engineering students.' },
    { date: '2025-08-28', headline: 'NKA Achieves Record Nickel Production in Q3 2025', excerpt: 'PT Nusa Karya Arindo reports a significant milestone in nickel ore production, exceeding quarterly targets through operational efficiency improvements.' },
    { date: '2025-07-10', headline: 'Community Health Initiative Reaches 5,000 Beneficiaries', excerpt: "NKA's community health program provides free medical checkups and health education to over 5,000 residents in East Halmahera communities." },
    { date: '2025-06-03', headline: 'NKA Implements Advanced Environmental Monitoring System', excerpt: 'PT Nusa Karya Arindo deploys cutting-edge environmental monitoring technology to track air and water quality around mining operations in real-time.' },
  ]
  const newsItemsID = [
    { headline: 'Transplantasi Terumbu Karang — NKA Dorong Pengayaan Ekosistem Laut Berkelanjutan', excerpt: 'PT Nusa Karya Arindo menunjukkan komitmennya terhadap pelestarian lingkungan melalui inisiatif transplantasi terumbu karang, berinvestasi dalam restorasi ekosistem laut jangka panjang.' },
    { headline: 'Grup Antam Lakukan Aksi Tanggap Bencana untuk Korban Banjir', excerpt: 'Sebagai bagian dari Grup ANTAM, PT Nusa Karya Arindo aktif berpartisipasi dalam upaya tanggap bencana, memberikan bantuan esensial dan dukungan kepada masyarakat terdampak banjir.' },
    { headline: 'PT Nusa Karya Arindo Raih Dua Penghargaan CSR Nasional untuk Program Komunitas', excerpt: 'PT Nusa Karya Arindo mendapat pengakuan di tingkat nasional dengan dua penghargaan bergengsi Tanggung Jawab Sosial Perusahaan.' },
    { headline: 'NKA Luncurkan Program Reboisasi Baru di Halmahera Timur', excerpt: 'PT Nusa Karya Arindo memulai program reboisasi skala besar yang bertujuan untuk memulihkan area tambang terdegradasi dan mempromosikan konservasi keanekaragaman hayati.' },
    { headline: 'NKA Gelar Penghargaan Keselamatan Tahunan untuk Operasi Pertambangan', excerpt: 'PT Nusa Karya Arindo memberikan pengakuan atas kinerja keselamatan luar biasa di seluruh lokasi tambang melalui upacara Penghargaan Keselamatan tahunan.' },
    { headline: 'Kemitraan dengan Universitas Lokal untuk Mengembangkan Talenta Pertambangan', excerpt: 'PT Nusa Karya Arindo menandatangani MoU dengan universitas terkemuka Indonesia untuk membuat program beasiswa dan magang bagi mahasiswa teknik pertambangan.' },
    { headline: 'NKA Capai Rekor Produksi Nikel di Q3 2025', excerpt: 'PT Nusa Karya Arindo melaporkan pencapaian signifikan dalam produksi bijih nikel, melampaui target kuartalan melalui peningkatan efisiensi operasional.' },
    { headline: 'Inisiatif Kesehatan Masyarakat Menjangkau 5.000 Penerima Manfaat', excerpt: 'Program kesehatan masyarakat NKA menyediakan pemeriksaan medis gratis dan edukasi kesehatan kepada lebih dari 5.000 penduduk di komunitas Halmahera Timur.' },
    { headline: 'NKA Implementasikan Sistem Pemantauan Lingkungan Canggih', excerpt: 'PT Nusa Karya Arindo menerapkan teknologi pemantauan lingkungan mutakhir untuk melacak kualitas udara dan air di sekitar operasi pertambangan secara real-time.' },
  ]

  for (let i = 0; i < newsItemsEN.length; i++) {
    const en = newsItemsEN[i]
    const id = newsItemsID[i]
    const slug = en.headline.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').substring(0, 80)
    const doc = await payload.create({
      collection: 'news',
      locale: 'en',
      data: {
        headline: en.headline,
        excerpt: en.excerpt,
        publishDate: en.date,
        slug,
        status: 'published',
        // featuredImage will be uploaded separately via admin
      } as any,
    })
    await payload.update({
      collection: 'news',
      id: doc.id,
      locale: 'id',
      data: {
        headline: id.headline,
        excerpt: id.excerpt,
      },
    })
  }
  console.log(`✅ ${newsItemsEN.length} news articles seeded`)

  // 6. Seed Tenders
  const tendersEN = [
    { id: '#NKA-24-001', title: 'Heavy Equipment Procurement for Open-Pit Mining', division: 'Mining Operations Division', value: '$12.4M', deadline: '2026-04-15', status: 'active' as const },
    { id: '#NKA-24-002', title: 'Environmental Monitoring System Installation', division: 'Environmental Management Division', value: '$3.8M', deadline: '2026-04-20', status: 'active' as const },
    { id: '#NKA-24-003', title: 'Nickel Ore Processing Plant Upgrade', division: 'Processing & Refinery Division', value: '$28.6M', deadline: '2026-04-10', status: 'closing-soon' as const },
    { id: '#NKA-24-004', title: 'Port Facility Expansion and Logistics', division: 'Logistics & Supply Chain Division', value: '$15.2M', deadline: '2026-04-30', status: 'active' as const },
    { id: '#NKA-24-005', title: 'Safety Equipment and PPE Supply Contract', division: 'Health & Safety Division', value: '$2.1M', deadline: '2026-04-08', status: 'closing-soon' as const },
    { id: '#NKA-24-006', title: 'Geological Survey and Exploration Services', division: 'Exploration Division', value: '$7.9M', deadline: '2026-04-25', status: 'active' as const },
  ]
  const tendersID = [
    { title: 'Pengadaan Alat Berat untuk Tambang Terbuka', division: 'Divisi Operasi Pertambangan' },
    { title: 'Instalasi Sistem Pemantauan Lingkungan', division: 'Divisi Manajemen Lingkungan' },
    { title: 'Peningkatan Pabrik Pengolahan Bijih Nikel', division: 'Divisi Pengolahan & Pemurnian' },
    { title: 'Ekspansi Fasilitas Pelabuhan dan Logistik', division: 'Divisi Logistik & Rantai Pasok' },
    { title: 'Kontrak Pasokan Peralatan Keselamatan dan APD', division: 'Divisi Kesehatan & Keselamatan' },
    { title: 'Jasa Survei Geologi dan Eksplorasi', division: 'Divisi Eksplorasi' },
  ]

  for (let i = 0; i < tendersEN.length; i++) {
    const en = tendersEN[i]
    const id = tendersID[i]
    const doc = await payload.create({
      collection: 'tenders',
      locale: 'en',
      data: {
        tenderId: en.id,
        title: en.title,
        division: en.division,
        estimatedValue: en.value,
        deadline: en.deadline,
        status: en.status,
      },
    })
    await payload.update({
      collection: 'tenders',
      id: doc.id,
      locale: 'id',
      data: {
        title: id.title,
        division: id.division,
      },
    })
  }
  console.log(`✅ ${tendersEN.length} tenders seeded`)

  // 7. Seed Board Members
  const directorsEN = [
    { name: 'KHAIDIR SAID', position: 'President Director', order: 1 },
    { name: 'AGUNG ADRIANTO', position: 'Operations Director', order: 2 },
    { name: 'DITO YULIANTO', position: 'Director of Finance, Risk Management & HR', order: 3 },
  ]
  const directorsID = [
    { position: 'Direktur Utama' },
    { position: 'Direktur Operasional' },
    { position: 'Direktur Keuangan, Manajemen Resiko & SDM' },
  ]

  for (let i = 0; i < directorsEN.length; i++) {
    const en = directorsEN[i]
    const id = directorsID[i]
    const doc = await payload.create({
      collection: 'board-members',
      locale: 'en',
      data: {
        name: en.name,
        position: en.position,
        memberType: 'director',
        order: en.order,
        // photo will be uploaded separately via admin
      },
    })
    await payload.update({
      collection: 'board-members',
      id: doc.id,
      locale: 'id',
      data: { position: id.position },
    })
  }

  const commDoc = await payload.create({
    collection: 'board-members',
    locale: 'en',
    data: {
      name: 'WISNU DANANDI HARYANTO',
      position: 'President Commissioner',
      memberType: 'commissioner',
      order: 1,
      photo: '' as any,
    },
  })
  await payload.update({
    collection: 'board-members',
    id: commDoc.id,
    locale: 'id',
    data: { position: 'Komisaris Utama' },
  })
  console.log('✅ Board members seeded')

  // 8. Seed Pages
  // Home page
  const homePage = await payload.create({
    collection: 'pages',
    locale: 'en',
    data: {
      title: 'Home',
      slug: 'home',
      heroTitle: 'WELCOME\nTO NKA',
      heroScrollText: 'Scroll down',
      status: 'published',
      layout: [
        {
          blockType: 'content',
          sectionTitle: 'WHO\nWE ARE',
          body: null,
          ctaLabel: 'Read More',
          ctaLink: '/who-we-are',
          imagePosition: 'left',
          layout: 'two-column',
        },
        {
          blockType: 'products',
          sectionTitle: 'OUR\nPRODUCT',
          items: [
            {
              name: 'NICKEL ORE',
              description: 'Nusa Karya Arindo produces high-quality nickel ore that meets international standards. Our nickel ore, with a nickel content of 1.8% or higher, is processed through environmentally responsible open-pit mining methods.',
              ctaLabel: 'Read More',
              ctaLink: '/business',
            },
            {
              name: 'NICKEL DERIVATIVES',
              description: 'Beyond raw ore, Nusa Karya Arindo is committed to supporting the development of nickel derivative products essential for the electric vehicle battery industry.',
              ctaLabel: 'Read More',
              ctaLink: '/business',
            },
          ],
        },
        {
          blockType: 'video',
          sectionTitle: 'COMPANY PROFILE',
          subtitle: 'NUSA KARYA\nARINDO',
        },
      ],
    } as any,
  })
  await payload.update({
    collection: 'pages',
    id: homePage.id,
    locale: 'id',
    data: {
      title: 'Beranda',
      heroTitle: 'SELAMAT DATANG\nDI NKA',
      heroScrollText: 'Gulir ke bawah',
      layout: [
        {
          blockType: 'content',
          sectionTitle: 'TENTANG\nKAMI',
          body: null,
          ctaLabel: 'Selengkapnya',
          ctaLink: '/who-we-are',
          imagePosition: 'left',
          layout: 'two-column',
        },
        {
          blockType: 'products',
          sectionTitle: 'PRODUK\nKAMI',
          items: [
            { name: 'BIJIH NIKEL', description: 'Nusa Karya Arindo memproduksi bijih nikel berkualitas tinggi yang memenuhi standar internasional.' },
            { name: 'TURUNAN NIKEL', description: 'Selain bijih mentah, Nusa Karya Arindo berkomitmen mendukung pengembangan produk turunan nikel.' },
          ],
        },
        {
          blockType: 'video',
          sectionTitle: 'PROFIL PERUSAHAAN',
          subtitle: 'NUSA KARYA\nARINDO',
        },
      ],
    } as any,
  })
  console.log('✅ Home page seeded')

  // Who We Are page
  const whoWeArePage = await payload.create({
    collection: 'pages',
    locale: 'en',
    data: {
      title: 'Who We Are',
      slug: 'who-we-are',
      heroTitle: 'WHO\nWE ARE',
      heroScrollText: 'Scroll down',
      status: 'published',
      layout: [
        {
          blockType: 'content',
          sectionTitle: 'OUR\nHISTORY',
          ctaLabel: 'Read More',
          imagePosition: 'left',
          layout: 'two-column',
        },
        {
          blockType: 'vision-mission',
          sectionTitle: 'VISION AND MISSION',
          visionTitle: 'OUR\nVISION',
          visionStatement: 'To Become the Best Environmentally Friendly Nickel Producer in Indonesia',
          visionPoints: [
            { point: 'Consistently conduct nickel ore operations and production in a safe, effective, reliable, and environmentally responsible manner.' },
            { point: 'Always place environmental management and conservation as top priorities across all business activities.' },
            { point: "Achieve the best occupational safety and health performance in Indonesia's nickel mining industry." },
          ],
          missionTitle: 'OUR\nMISSION',
          missionPoints: [
            { point: 'Carry out environmentally responsible nickel ore mining and sales through best practices.' },
            { point: 'Conduct exploration activities to increase reserves and support long-term business sustainability.' },
            { point: 'Deliver competitive returns and significant benefits to shareholders, the government, and society.' },
            { point: 'Develop competent, globally minded human resources and foster self-reliant communities.' },
          ],
        },
        {
          blockType: 'company-structure',
          sectionTitle: 'COMPANY\nSTRUCTURE',
          tabs: [
            { label: 'Organization Structure' },
            { label: 'Group Structure' },
            { label: 'Ownership Structure' },
          ],
        },
      ],
    } as any,
  })
  await payload.update({
    collection: 'pages',
    id: whoWeArePage.id,
    locale: 'id',
    data: {
      title: 'Tentang Kami',
      heroTitle: 'TENTANG\nKAMI',
      heroScrollText: 'Gulir ke bawah',
      layout: [
        {
          blockType: 'content',
          sectionTitle: 'SEJARAH\nKAMI',
          ctaLabel: 'Selengkapnya',
          imagePosition: 'left',
          layout: 'two-column',
        },
        {
          blockType: 'vision-mission',
          sectionTitle: 'VISI DAN MISI',
          visionTitle: 'VISI\nKAMI',
          visionStatement: 'Menjadi Produsen Nikel Ramah Lingkungan Terbaik di Indonesia',
          visionPoints: [
            { point: 'Secara konsisten melaksanakan operasi dan produksi bijih nikel secara aman, efektif, andal, dan bertanggung jawab terhadap lingkungan.' },
            { point: 'Selalu menempatkan pengelolaan dan konservasi lingkungan sebagai prioritas utama di seluruh kegiatan bisnis.' },
            { point: 'Mencapai kinerja keselamatan dan kesehatan kerja terbaik di industri pertambangan nikel Indonesia.' },
          ],
          missionTitle: 'MISI\nKAMI',
          missionPoints: [
            { point: 'Melaksanakan penambangan dan penjualan bijih nikel yang bertanggung jawab lingkungan melalui praktik terbaik.' },
            { point: 'Melakukan kegiatan eksplorasi untuk meningkatkan cadangan dan mendukung keberlanjutan bisnis jangka panjang.' },
            { point: 'Memberikan pengembalian kompetitif dan manfaat signifikan bagi pemegang saham, pemerintah, dan masyarakat.' },
            { point: 'Mengembangkan sumber daya manusia yang kompeten, berwawasan global, dan membina masyarakat mandiri.' },
          ],
        },
        {
          blockType: 'company-structure',
          sectionTitle: 'STRUKTUR\nPERUSAHAAN',
          tabs: [
            { label: 'Struktur Organisasi' },
            { label: 'Struktur Grup' },
            { label: 'Struktur Kepemilikan' },
          ],
        },
      ],
    } as any,
  })
  console.log('✅ Who We Are page seeded')

  // Business page
  const businessPage = await payload.create({
    collection: 'pages',
    locale: 'en',
    data: {
      title: 'Business',
      slug: 'business',
      heroTitle: 'OUR\nBUSINESS',
      heroScrollText: 'Scroll down',
      status: 'published',
      layout: [
        {
          blockType: 'content',
          sectionTitle: 'OUR BUSINESS',
          imagePosition: 'none',
          layout: 'full-width',
        },
        {
          blockType: 'operation-area',
          sectionTitle: 'OPERATION\nAREA',
          concessionTitle: 'AREA\nKONSESI',
          concessionDetails: 'Kabupaten Halmahera Timur\nProvince: Maluku Utara\nStatus: IUP Operasi Produksi\nConcession area: ± 20,763 hectares\nCommodity: Nickel',
          concessionNote: 'This is one of the main nickel mining areas in Indonesia (nickel belt), especially for battery needs and the downstream industry.',
          miningTitle: 'MINING\nCHARACTERISTICS',
          miningPoints: [
            { point: 'Method: Open-pit mining' },
            { point: 'Focus: Nickel ore production' },
            { point: 'Lifecycle: Including exploration for reserve enhancement' },
          ],
          operationAreas: 'Tanjung Buli\nSangaji Utara\nMoronopo\nSangaji Tenggara\nSangaji Selatan',
        },
      ],
    } as any,
  })
  await payload.update({
    collection: 'pages',
    id: businessPage.id,
    locale: 'id',
    data: {
      title: 'Bisnis',
      heroTitle: 'BISNIS\nKAMI',
      heroScrollText: 'Gulir ke bawah',
      layout: [
        {
          blockType: 'content',
          sectionTitle: 'BISNIS KAMI',
          imagePosition: 'none',
          layout: 'full-width',
        },
        {
          blockType: 'operation-area',
          sectionTitle: 'WILAYAH\nOPERASI',
          concessionTitle: 'AREA\nKONSESI',
          concessionDetails: 'Kabupaten Halmahera Timur\nProvinsi: Maluku Utara\nStatus: IUP Operasi Produksi\nLuas konsesi: ± 20.763 hektar\nKomoditas: Nikel',
          concessionNote: 'Ini merupakan salah satu kawasan utama pertambangan nikel di Indonesia (nickel belt), terutama untuk kebutuhan baterai dan industri hilirisasi.',
          miningTitle: 'KARAKTERISTIK\nTAMBANG',
          miningPoints: [
            { point: 'Metode: Open-pit mining (tambang terbuka)' },
            { point: 'Fokus: Produksi bijih nikel' },
            { point: 'Lifecycle: Termasuk eksplorasi untuk peningkatan cadangan' },
          ],
          operationAreas: 'Tanjung Buli\nSangaji Utara\nMoronopo\nSangaji Tenggara\nSangaji Selatan',
        },
      ],
    } as any,
  })
  console.log('✅ Business page seeded')

  // Career page
  const careerPage = await payload.create({
    collection: 'pages',
    locale: 'en',
    data: {
      title: 'Career',
      slug: 'career',
      heroTitle: 'OUR\nCAREER',
      heroScrollText: 'Scroll down',
      status: 'published',
      layout: [
        {
          blockType: 'recruitment',
          sectionTitle: 'RECRUITMENT',
          paragraphs: [
            { text: 'PT NKA is committed to providing equal employment opportunities and continuously seeks talented professionals with experience in the mining industry.' },
            { text: 'If you meet these criteria, we invite you to send your resume in Adobe Acrobat (PDF) format to the email address: recruitment@pt-nka.co.id.' },
            { text: 'Please note that only candidates who meet the qualifications required for available positions will be contacted.' },
            { text: 'We thank you for your interest and trust in joining PT NKA.' },
          ],
          contactEmail: 'recruitment@pt-nka.co.id',
        },
      ],
    } as any,
  })
  await payload.update({
    collection: 'pages',
    id: careerPage.id,
    locale: 'id',
    data: {
      title: 'Karir',
      heroTitle: 'KARIR\nKAMI',
      heroScrollText: 'Gulir ke bawah',
      layout: [
        {
          blockType: 'recruitment',
          sectionTitle: 'REKRUTMEN',
          paragraphs: [
            { text: 'PT NKA berkomitmen untuk menyediakan kesempatan kerja yang setara serta terus mencari profesional berbakat dengan pengalaman di industri pertambangan.' },
            { text: 'Apabila Anda memenuhi kriteria tersebut, kami mengundang Anda untuk mengirimkan resume dalam format Adobe Acrobat (PDF) ke alamat email: recruitment@pt-nka.co.id.' },
            { text: 'Perlu diperhatikan bahwa hanya kandidat yang memenuhi kualifikasi sesuai dengan kebutuhan posisi yang tersedia yang akan dihubungi.' },
            { text: 'Kami mengucapkan terima kasih atas minat dan kepercayaan Anda untuk bergabung bersama PT NKA.' },
          ],
          contactEmail: 'recruitment@pt-nka.co.id',
        },
      ],
    } as any,
  })
  console.log('✅ Career page seeded')

  // Partnership page
  const partnershipPage = await payload.create({
    collection: 'pages',
    locale: 'en',
    data: {
      title: 'Partnership',
      slug: 'partnership',
      heroTitle: 'OUR\nPARTNERSHIP',
      heroScrollText: 'Scroll down',
      status: 'published',
      layout: [
        {
          blockType: 'partnership',
          sectionTitle: 'PARTNERSHIP',
          opportunityIndexTitle: 'Opportunity Index',
          vendorStandardsTitle: 'Essential Vendor Standards',
          standards: [
            { title: 'ISO 9001 Compliance', description: 'Verified quality management system mandatory for all tier-1 contractors.' },
            { title: 'Financial Stability', description: 'Last 3 years of audited statements showing liquidity ratios above 1.5.' },
            { title: 'Legal Clearance', description: 'No pending litigation or unresolved environmental citations.' },
            { title: 'HSE Mandate', description: 'Zero-incident safety record for projects exceeding $5M value.' },
          ],
          registerTitle: 'REGISTER AS VENDOR',
          registerSubtitle: 'Access the Resource Library',
          formFields: [
            { label: 'Company Entity', placeholder: 'Full Registered Name', fieldType: 'text' },
            { label: 'Tax Identification', placeholder: 'VAT/GST/Tax ID', fieldType: 'text' },
            { label: 'Primary Email', placeholder: 'official@company.com', fieldType: 'email' },
            { label: 'Industrial Specialization', placeholder: 'Select Capability', fieldType: 'select' },
          ],
          consentText: 'I consent to technical vetting and industrial data verification protocols.',
          submitLabel: 'Initiate Onboarding',
          resources: [
            { name: 'Tender Guide v4.2', meta: 'PDF - 2.4MB' },
            { name: 'Annual Briefing', meta: 'DEC 01' },
          ],
        },
      ],
    } as any,
  })
  await payload.update({
    collection: 'pages',
    id: partnershipPage.id,
    locale: 'id',
    data: {
      title: 'Kemitraan',
      heroTitle: 'KEMITRAAN\nKAMI',
      heroScrollText: 'Gulir ke bawah',
      layout: [
        {
          blockType: 'partnership',
          sectionTitle: 'KEMITRAAN',
          opportunityIndexTitle: 'Indeks Peluang',
          vendorStandardsTitle: 'Standar Vendor Penting',
          standards: [
            { title: 'Kepatuhan ISO 9001', description: 'Sistem manajemen mutu terverifikasi wajib untuk semua kontraktor tier-1.' },
            { title: 'Stabilitas Keuangan', description: 'Laporan keuangan audit 3 tahun terakhir menunjukkan rasio likuiditas di atas 1,5.' },
            { title: 'Kelayakan Hukum', description: 'Tidak ada litigasi tertunda atau pelanggaran lingkungan yang belum diselesaikan.' },
            { title: 'Mandat K3L', description: 'Catatan keselamatan tanpa insiden untuk proyek dengan nilai melebihi $5 juta.' },
          ],
          registerTitle: 'DAFTAR SEBAGAI VENDOR',
          registerSubtitle: 'Akses Perpustakaan Sumber Daya',
          formFields: [
            { label: 'Entitas Perusahaan', placeholder: 'Nama Terdaftar Lengkap', fieldType: 'text' },
            { label: 'Identifikasi Pajak', placeholder: 'NPWP/ID Pajak', fieldType: 'text' },
            { label: 'Email Utama', placeholder: 'resmi@perusahaan.com', fieldType: 'email' },
            { label: 'Spesialisasi Industri', placeholder: 'Pilih Kapabilitas', fieldType: 'select' },
          ],
          consentText: 'Saya menyetujui pemeriksaan teknis dan protokol verifikasi data industri.',
          submitLabel: 'Mulai Orientasi',
          resources: [
            { name: 'Panduan Tender v4.2', meta: 'PDF - 2.4MB' },
            { name: 'Briefing Tahunan', meta: 'DES 01' },
          ],
        },
      ],
    } as any,
  })
  console.log('✅ Partnership page seeded')

  // News listing page
  const newsPage = await payload.create({
    collection: 'pages',
    locale: 'en',
    data: {
      title: 'News',
      slug: 'news',
      heroTitle: 'OUR\nNEWS',
      heroScrollText: 'Scroll down',
      status: 'published',
      layout: [],
    } as any,
  })
  await payload.update({
    collection: 'pages',
    id: newsPage.id,
    locale: 'id',
    data: {
      title: 'Berita',
      heroTitle: 'BERITA\nKAMI',
      heroScrollText: 'Gulir ke bawah',
      layout: [],
    } as any,
  })
  console.log('✅ News page seeded')

  // Board Members page
  const boardPage = await payload.create({
    collection: 'pages',
    locale: 'en',
    data: {
      title: 'Board Members',
      slug: 'board-members',
      heroTitle: 'BOARDS\nMEMBER',
      heroScrollText: 'Scroll down',
      status: 'published',
      layout: [],
    } as any,
  })
  await payload.update({
    collection: 'pages',
    id: boardPage.id,
    locale: 'id',
    data: {
      title: 'Anggota Dewan',
      heroTitle: 'ANGGOTA\nDEWAN',
      heroScrollText: 'Gulir ke bawah',
      layout: [],
    } as any,
  })
  console.log('✅ Board Members page seeded')

  console.log('\n🎉 Seeding complete!')
  console.log('📧 Login: admin@pt-nka.co.id / admin123')
  console.log('🔗 Admin: http://localhost:3001/admin')

  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
