import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

import Breadcrumb from '../../Breadcrumb';
import Section from '../../Section';
import Accordion from '../../Accordion';
import ContactSectionBottom from '../../Section/ContactSection/ContactSectionBottom';
import { SITE_URL } from '../../../lib/sanity';

const PAGE_PATH = '/service/bail-lawyer-karachi';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PHOTO = '/images/AshfaqShahBukhari.jpg';

const H1 = 'Bail Lawyer in Karachi — Pre-Arrest, Post-Arrest and Urgent Bail';

const BODY = { color: '#555', lineHeight: '1.8' };
const LINK_STYLE = { fontWeight: 600 };
const BTN =
  'cs_btn cs_style_1 cs_fs_16 cs_rounded_5 cs_pl_30 cs_pr_30 cs_pt_10 cs_pb_10 overflow-hidden';

/**
 * The page body, in the order the content brief gives it. Each block is
 * [kind, content]: p = paragraph, h3 = sub-heading, ul = plain list,
 * lul = list whose "Label: text" items show the label in bold, table = the
 * comparison table below.
 */
const SECTIONS = [
  {
    heading: 'What Does a Bail Lawyer Do in Karachi?',
    blocks: [
      ['p', 'A bail lawyer represents people who want protection from arrest or release from police custody. The lawyer reviews the First Information Report (FIR), prepares the bail application and presents legal arguments before the relevant Magistrate, Sessions Court or Sindh High Court. They also guide clients through court requirements, surety arrangements and release procedures.'],
      ['p', 'A bail matter needs careful preparation. The lawyer must understand the allegations, relevant laws and available evidence before choosing the right legal approach.'],
      ['lul', [
        'FIR review: Examines the First Information Report and identifies the sections of law involved.',
        'Legal advice: Explains whether pre-arrest or post-arrest bail may apply.',
        'Application drafting: Prepares the bail petition and supporting documents.',
        'Court representation: Presents arguments before the relevant Magistrate, Sessions Court or Sindh High Court.',
        'Surety arrangements: Explains the requirements for surety bonds and supporting documents.',
        'Court updates: Keeps the client informed about hearings, orders and further requirements.',
      ]],
      ['p', 'The lawyer also explains possible risks and legal options. This helps clients make informed decisions throughout the proceedings.'],
    ],
  },
  {
    heading: 'Types of Bail in Pakistan',
    blocks: [
      ['p', "Pakistan's criminal procedure provides different forms of bail. The correct option depends on whether an arrest has happened, the offence involved and the stage of the case. A lawyer must review these details before recommending a bail application."],
      ['h3', '1. Pre-Arrest Bail (Section 498 CrPC)'],
      ['p', 'Pre-arrest bail is requested before a person is arrested. It may apply when someone fears arrest in a registered criminal case. The applicant must present legal grounds for protection before the competent court.'],
      ['p', 'A pre-arrest bail application may be filed before the Sessions Court or High Court, subject to the applicable law.'],
      ['ul', [
        'Review the FIR and allegations.',
        'Assess the grounds for seeking protection.',
        'Prepare the bail application.',
        'Represent the applicant during hearings.',
        'Explain any conditions imposed by the court.',
      ]],
      ['p', 'Pre-arrest bail is not automatic. The court examines the circumstances before making a decision.'],
      ['h3', '2. Post-Arrest Bail (Section 497 CrPC)'],
      ['p', 'Post-arrest bail is requested after the police have arrested someone. The application asks the court to release the accused while the criminal proceedings continue.'],
      ['p', 'The court considers the offence, available evidence and relevant legal grounds. The application may be heard by a competent Magistrate, Sessions Court or High Court.'],
      ['p', 'A post-arrest bail lawyer can review the arrest record, remand orders and investigation material. The lawyer then prepares arguments based on the facts and applicable law.'],
      ['h3', '3. Statutory Bail (Bail Due to Trial Delay)'],
      ['p', 'Statutory bail may apply when an accused person remains in custody beyond the time limits set by Section 497 CrPC. The law considers the nature of the offence and whether the delay was caused by the accused.'],
      ['p', 'Section 497 contains specific time thresholds and exceptions. Therefore, eligibility must be checked against the actual case record and current law.'],
      ['h3', '4. Protective or Transit Bail'],
      ['p', 'Protective or transit bail may help a person who needs temporary protection to approach the court with proper jurisdiction in another city.'],
      ['p', 'It can be relevant when an FIR is registered outside Karachi. The person may need time to reach the appropriate court without immediate arrest.'],
      ['p', 'The court decides whether such protection is appropriate. It may impose conditions and limit the protection to a specific period.'],
      ['h3', '5. Bail Cancellation'],
      ['p', 'Bail cancellation is an application asking the court to withdraw bail previously granted to an accused person.'],
      ['p', 'This may happen when the accused violates bail conditions, misuses the liberty granted by the court or interferes with the legal proceedings.'],
      ['p', 'Section 497(5) CrPC provides a legal basis for cancellation in relevant cases. The court examines the circumstances before deciding the application.'],
      ['h3', 'Quick Comparison of Bail Types'],
      ['table'],
    ],
  },
  {
    heading: 'Our Bail Lawyer Services in Karachi',
    blocks: [
      ['p', 'Bail services cover different stages of criminal proceedings. Our legal team can assess the case, identify the appropriate legal remedy and explain the next steps. The service required depends on the offence, court jurisdiction and current status of the proceedings.'],
      ['h3', 'Pre-Arrest Bail Applications'],
      ['p', 'We assist with pre-arrest bail applications under Section 498 CrPC. The process begins with reviewing the FIR and understanding why the applicant fears arrest. The legal grounds are then assessed. An application is prepared for presentation before the competent court.'],
      ['h3', 'Post-Arrest Bail Applications'],
      ['p', 'We assist individuals who have already been arrested and want to seek release. The lawyer reviews the FIR, arrest details, remand orders and available investigation material. The application is prepared according to the applicable provisions of criminal law.'],
      ['h3', 'Statutory Bail Applications'],
      ['p', 'We assess cases involving prolonged detention and trial delays. This includes reviewing the custody period, hearing history and reasons for delay. The application is prepared where the legal requirements are satisfied.'],
      ['h3', 'Protective and Transit Bail'],
      ['p', 'We assist with matters involving temporary protection when a person needs to approach a court outside Karachi. The legal team reviews the FIR, location of the case and relevant court jurisdiction before advising on the available remedy.'],
      ['h3', 'Bail Cancellation Matters'],
      ['p', 'We also assist in proceedings involving requests to cancel previously granted bail. These matters require a review of the original bail order and the grounds raised for cancellation. The court must consider the available material before making its decision.'],
    ],
  },
  {
    heading: 'Courts We Appear in Across Karachi',
    blocks: [
      ['p', 'Bail applications are heard by different criminal courts depending on the offence and stage of the proceedings. Karachi has several district court jurisdictions, along with the Sindh High Court. The correct court must be identified before filing an application.'],
      ['h3', 'District Sessions Courts'],
      ['p', 'Bail matters may be heard before the relevant Sessions Courts in:'],
      ['ul', ['District East', 'District South', 'District Central', 'District West', 'District Malir']],
      ['p', 'The appropriate district generally depends on the location and jurisdiction of the case.'],
      ['h3', 'Judicial Magistrate Courts'],
      ['p', 'Judicial Magistrate Courts handle criminal proceedings within their legal powers. Certain bail matters may be brought before these courts, depending on the offence and applicable provisions.'],
      ['h3', 'Sindh High Court'],
      ['p', 'The Sindh High Court hears bail matters within its jurisdiction. It may also consider applications following decisions by lower courts, where the law permits.'],
      ['p', 'A Sindh High Court bail lawyer can assess whether approaching the High Court is appropriate for the particular case.'],
      ['h3', 'Special Courts'],
      ['p', 'Certain offences fall under special laws and may be heard by designated courts. These can include narcotics and Anti-Terrorism Court matters. The applicable law and court jurisdiction must be checked before filing.'],
    ],
  },
  {
    heading: 'How Does the Bail Process Work in Karachi?',
    blocks: [
      ['p', 'The bail process generally involves reviewing the case, preparing an application, attending court hearings and completing surety requirements if bail is granted. Each case follows its own timeline. The steps also depend on whether the person has been arrested.'],
      ['h3', 'Step 1: Initial Legal Consultation'],
      ['p', 'The first step is discussing the matter with a lawyer. Share the FIR, arrest information and any existing court orders. The lawyer reviews the available information and explains possible legal options.'],
      ['h3', 'Step 2: Review of the FIR and Case Details'],
      ['p', 'The lawyer examines the allegations and sections of law mentioned in the FIR. They also check the investigation status, arrest details and previous proceedings.'],
      ['h3', 'Step 3: Preparation of the Bail Application'],
      ['p', 'After reviewing the case, the lawyer prepares the relevant application. The application explains the legal grounds for seeking bail and includes supporting documents.'],
      ['h3', 'Step 4: Filing Before the Relevant Court'],
      ['p', 'The application is submitted before the court with the required documents. The court may issue notice to the prosecution and schedule a hearing.'],
      ['h3', 'Step 5: Court Hearing'],
      ['p', 'The lawyer presents arguments supporting the application. The prosecution may also present its position. The judge considers the facts, legal provisions and available material.'],
      ['h3', 'Step 6: Court Order and Surety Bonds'],
      ['p', "If bail is granted, the court may require a surety bond or other conditions. The surety must satisfy the court's requirements."],
      ['h3', 'Step 7: Release Procedure'],
      ['p', 'After the required bonds and release documents are completed, the release order is processed. The person must follow the conditions imposed by the court and attend future hearings.'],
    ],
  },
  {
    heading: 'Documents Required for a Bail Application',
    blocks: [
      ['p', 'The documents required depend on the type of bail and the stage of the criminal case. However, the FIR, identity documents and previous court orders are useful starting points. Providing accurate documents helps the lawyer understand the case and prepare the application.'],
      ['lul', [
        'FIR copy: The First Information Report registered with the police.',
        'CNIC copy: Computerised National Identity Card of the accused.',
        'Case details: FIR number, police station and relevant sections.',
        'Arrest information: Arrest memo or other available custody records.',
        'Remand orders: Previous orders passed by the Magistrate.',
        'Previous court orders: Any earlier bail applications or decisions.',
        'Supporting evidence: Relevant records, documents or communications.',
        'Surety documents: Identification and financial documents, if required by the court.',
      ]],
      ['p', 'If you do not have every document, contact a lawyer and explain what is missing. The legal team can advise which records are necessary.'],
    ],
  },
  {
    heading: 'Common Criminal Cases Involving Bail Applications',
    blocks: [
      ['p', 'Bail applications may arise in different types of criminal cases. The applicable law and available legal grounds depend on the offence and supporting material. Some matters also involve special legislation, which may create additional requirements.'],
      ['h3', 'Narcotics Cases'],
      ['p', 'Narcotics cases involve allegations under the Control of Narcotic Substances Act, 1997. Bail applications require careful review of the relevant provisions, investigation record and available evidence.'],
      ['h3', 'FIA Cases'],
      ['p', 'The Federal Investigation Agency (FIA) investigates certain federal offences. These may involve financial matters, fraud and other offences under federal laws. A lawyer must identify the applicable statute and court before assessing bail options.'],
      ['h3', 'NAB Cases'],
      ['p', 'National Accountability Bureau (NAB) proceedings involve allegations covered by accountability laws. These matters may have special procedures and bail considerations.'],
      ['h3', 'Cheque Dishonour Cases'],
      ['p', 'Cases involving dishonoured cheques may raise criminal allegations under relevant provisions of the Pakistan Penal Code. The lawyer may need to review the cheque, transaction records and supporting documents.'],
      ['h3', 'Fraud and Financial Cases'],
      ['p', 'Fraud cases may involve allegations of deception, forgery or financial misconduct. The FIR, financial records and transaction history can help the lawyer assess the matter.'],
      ['h3', 'Theft and Robbery Cases'],
      ['p', 'These cases involve allegations concerning unlawful taking of property. Bail eligibility depends on the relevant offence, punishment and case circumstances.'],
      ['h3', 'Murder and Serious Criminal Cases'],
      ['p', 'Bail applications may also arise in murder and other serious criminal cases. The court applies the relevant legal standards and examines the available material carefully. No particular outcome can be promised.'],
    ],
  },
  {
    heading: 'How Long Does It Take to Get Bail in Pakistan?',
    blocks: [
      ['p', 'There is no fixed number of days for every bail application in Pakistan. The time depends on the offence, court schedule, urgency and case documents. Some applications may receive an early hearing, while others require additional proceedings or responses from the prosecution.'],
      ['p', 'Several factors can affect the timeline:'],
      ['ul', [
        'Whether the application is pre-arrest or post-arrest.',
        'The seriousness and nature of the alleged offence.',
        'Availability of the FIR and supporting documents.',
        'Court workload and hearing schedules.',
        'Whether the prosecution needs time to respond.',
        'Whether additional legal questions arise.',
      ]],
      ['p', 'An urgent bail lawyer can review the matter and explain the next procedural steps.'],
      ['p', 'However, no lawyer can guarantee a particular hearing date or court decision.'],
    ],
  },
  {
    heading: 'How Much Does a Bail Lawyer Cost in Karachi?',
    blocks: [
      ['p', 'Bail lawyer fees in Karachi depend on the nature of the case and the legal work required. There is no single fee for every bail application. The court, urgency, complexity and number of hearings can affect the overall cost.'],
      ['p', 'The main factors include:'],
      ['lul', [
        'Type of bail: Pre-arrest, post-arrest and statutory bail may involve different work.',
        'Case complexity: Serious or complicated allegations may require additional preparation.',
        'Court jurisdiction: The relevant court and proceedings affect the work involved.',
        'Urgency: Immediate applications may require additional preparation.',
        'Number of hearings: Multiple appearances can affect the overall fee.',
        'Additional work: Related petitions and further proceedings may require separate arrangements.',
      ]],
      ['p', 'Before proceeding, ask the lawyer to explain the professional fee and what it covers. You should also clarify whether court expenses, documentation and additional appearances are included.'],
    ],
  },
  {
    heading: 'Why Choose Our Legal Team for Bail Matters?',
    blocks: [
      ['p', 'Choosing legal representation requires checking professional qualifications, criminal law experience and knowledge of the relevant courts. Clear communication is also important. You should understand the legal process, expected work and possible challenges before making a decision.'],
      ['lul', [
        "Relevant experience: Confirm the lawyer's experience in criminal proceedings.",
        'Professional qualifications: Check enrolment and bar association details.',
        'Court practice: Confirm the courts where the lawyer appears.',
        'Clear communication: Expect straightforward explanations of legal procedures.',
        'Case preparation: Ensure the lawyer reviews the FIR and supporting documents.',
        'Fee transparency: Discuss professional fees before starting the work.',
        'Confidentiality: Ask how personal information and case documents are handled.',
      ]],
      ['p', 'Every criminal matter is different. Legal advice should be based on the actual facts and applicable law.'],
    ],
  },
];

const BAIL_TYPES_TABLE = {
  head: ['Type of bail', 'When it applies', 'Main purpose'],
  rows: [
    ['Pre-arrest bail', 'Before arrest', 'Protection from arrest'],
    ['Post-arrest bail', 'After arrest', 'Release from custody'],
    ['Statutory bail', 'When qualifying trial delays occur', 'Relief under the delay provisions'],
    ['Protective bail', 'When temporary protection is needed to approach another court', 'Time to reach the competent court'],
    ['Bail cancellation', 'When grounds exist to withdraw existing bail', 'Cancellation of previously granted bail'],
  ],
};

const PROFESSIONAL_DETAILS = [
  'Name: Ashfaq Shah Bukhari',
  'Position: Senior Partner, Karachi Law Firms',
  'Practice areas: Bail and criminal defence, civil law, constitutional advocacy, legal research',
  'Head office: Office 104, 1st Floor, Fareed Chambers, Abdullah Haroon Road, Saddar, Karachi 74400',
  'Phone: +92 300 0927678',
  'Email: info@karachilawfirms.pk',
];

const CONTACT_DETAILS = [
  'Phone: +92 300 0927678',
  'Email: info@karachilawfirms.pk',
  'Karachi Head Office: 104, 1st Floor, Fareed Chambers, Abdullah Haroon Road, Saddar, Karachi 74400.',
  'Islamabad Office: No. 02, Block No. 02, Street No. 31, G-8/4, Pervaiz Market, near Rescue 15, Islamabad 44000.',
  'Website: https://karachilawfirms.pk/',
];

const FAQS = [
  {
    title: 'What Is the Difference Between Pre-Arrest and Post-Arrest Bail?',
    desc: 'Pre-arrest bail is requested before a person is arrested. It seeks protection from arrest in a registered criminal case. Post-arrest bail is requested after the police have arrested someone. It seeks release from custody while proceedings continue. Both applications require the court to examine the relevant legal grounds.',
  },
  {
    title: 'How Many Days Does It Take to Get Bail in Pakistan?',
    desc: "There is no fixed number of days for obtaining bail in Pakistan. The timeline depends on the case, court schedule, documents and prosecution response. Urgent matters may receive an early hearing. However, the hearing date and final decision remain within the court's authority.",
  },
  {
    title: 'What Are the Typical Bail Lawyer Fees in Karachi?',
    desc: 'Bail lawyer fees in Karachi vary according to the offence, court, urgency and legal work involved. Some matters require more preparation and hearings than others. Ask the lawyer for a clear fee breakdown before proceeding. Court expenses and additional applications should also be discussed.',
  },
  {
    title: 'Can I Get Bail in a Non-Bailable Offence?',
    desc: 'Yes, bail may be available in certain non-bailable offences. However, it is not an automatic right. Section 497 CrPC governs bail in these cases. The court examines the alleged offence, available evidence and relevant legal grounds before making its decision.',
  },
  {
    title: 'What Documents Are Needed for a Bail Application?',
    desc: "Common documents include the FIR, accused person's CNIC, case details and previous court orders. Arrest and remand documents may also be required. Supporting evidence can help the lawyer understand the allegations. The exact documents depend on the type of bail and the court proceedings.",
  },
  {
    title: 'What Is Statutory Bail?',
    desc: 'Statutory bail refers to relief available under the delay provisions of Section 497 CrPC. It may apply when an accused person remains detained beyond the legal time limits without trial completion. The law also provides exceptions. A lawyer must review the detention period and reasons for delay.',
  },
  {
    title: 'Can Bail Be Cancelled After It Is Granted?',
    desc: 'Yes, a court can cancel bail when legal grounds exist. This may involve misuse of bail, interference with evidence or violation of court conditions. Section 497(5) CrPC provides for cancellation in relevant cases. The court considers the application and supporting material before deciding.',
  },
  {
    title: 'Where Can I Get Free Legal Advice in Sindh?',
    desc: 'The Legal Aid Society operates the Sindh Legal Advisory Call Center (SLACC). Its official website lists a toll-free helpline at 0800-70806. The service is listed as available 24 hours a day. Contact the helpline to confirm the current service and available assistance.',
  },
  {
    title: 'Can a Bail Lawyer Help Me If I Am in Another City?',
    desc: 'Yes, a lawyer in Karachi may assist with a case involving another city, depending on jurisdiction and court requirements. Protective or transit bail may be considered where appropriate. The lawyer can review the FIR, identify the competent court and explain the available legal process.',
  },
];

const P = ({ children }) => (
  <p className="cs_fs_17 cs_fs_lg_16 cs_mb_20" style={BODY}>
    {children}
  </p>
);

const H2 = ({ children }) => (
  <h2 className="cs_fs_30 cs_fs_lg_24 cs_fw_700 cs_mb_20">{children}</h2>
);

const H3 = ({ children }) => (
  <h3 className="cs_fs_22 cs_fs_lg_20 cs_fw_700 cs_mb_15 cs_mt_10">{children}</h3>
);

/** A bulleted list. With `labelled`, the text before the first ": " is bold. */
const List = ({ items, labelled }) => (
  <ul className="cs_fs_17 cs_fs_lg_16 cs_mb_20" style={{ ...BODY, paddingLeft: '22px' }}>
    {items.map((item) => {
      const split = labelled ? item.indexOf(': ') : -1;
      return (
        <li key={item} className="cs_mb_10">
          {split > 0 ? (
            <>
              <strong>{item.slice(0, split + 1)}</strong>
              {item.slice(split + 1)}
            </>
          ) : (
            item
          )}
        </li>
      );
    })}
  </ul>
);

const ComparisonTable = () => (
  // Scrolls sideways inside its own box on a narrow phone rather than
  // pushing the whole page wider than the screen (as on the Lawyer Fees page).
  <div className="cs_mb_30" style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
    <table
      style={{
        width: '100%',
        minWidth: '520px',
        borderCollapse: 'collapse',
        border: '1px solid #e3e6ee',
        backgroundColor: '#fff',
        marginBottom: 0,
      }}
    >
      <thead>
        <tr style={{ backgroundColor: '#1f3a5f' }}>
          {BAIL_TYPES_TABLE.head.map((label) => (
            <th
              key={label}
              scope="col"
              style={{ padding: '12px 14px', textAlign: 'left', color: '#fff' }}
            >
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {BAIL_TYPES_TABLE.rows.map(([type, when, purpose], i) => (
          <tr key={type} style={{ backgroundColor: i % 2 ? '#f7f8fb' : '#fff' }}>
            <th
              scope="row"
              style={{ padding: '12px 14px', borderTop: '1px solid #e3e6ee', textAlign: 'left' }}
            >
              {type}
            </th>
            <td style={{ padding: '12px 14px', borderTop: '1px solid #e3e6ee' }}>{when}</td>
            <td style={{ padding: '12px 14px', borderTop: '1px solid #e3e6ee' }}>{purpose}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const renderBlock = ([kind, content], index) => {
  switch (kind) {
    case 'p':
      return <P key={index}>{content}</P>;
    case 'h3':
      return <H3 key={index}>{content}</H3>;
    case 'ul':
      return <List key={index} items={content} />;
    case 'lul':
      return <List key={index} items={content} labelled />;
    case 'table':
      return <ComparisonTable key={index} />;
    default:
      return null;
  }
};

const BailLawyerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // One graph, as the content brief supplies it. URLs are built from SITE_URL,
  // and the FAQ entries come from the same array the accordion renders, so the
  // two cannot drift apart. No other component emits an Organization, so the
  // LegalService and WebSite nodes live here rather than being referenced.
  const graphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LegalService',
        '@id': ORG_ID,
        name: 'Karachi Law Firms',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/main-logo.png`,
        image: `${SITE_URL}/images/main-logo.png`,
        email: 'info@karachilawfirms.pk',
        telephone: '+923000927678',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Office 104, 1st Floor, Fareed Chambers, Abdullah Haroon Rd, Saddar',
          addressLocality: 'Karachi',
          addressRegion: 'Sindh',
          postalCode: '74400',
          addressCountry: 'PK',
        },
        hasMap: 'https://maps.app.goo.gl/8XPrxhUbbA5rHHAr5',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '00:00',
          closes: '23:59',
        },
        areaServed: { '@type': 'City', name: 'Karachi' },
        sameAs: ['https://maps.app.goo.gl/8XPrxhUbbA5rHHAr5'],
      },
      {
        '@type': 'Person',
        '@id': `${PAGE_URL}#lawyer`,
        name: 'Ashfaq Shah Bukhari',
        jobTitle: 'Senior Partner',
        image: `${SITE_URL}${PHOTO}`,
        worksFor: { '@id': ORG_ID },
        knowsAbout: [
          'Bail applications',
          'Pre-arrest bail',
          'Post-arrest bail',
          'Criminal defense',
          'Constitutional advocacy',
        ],
      },
      {
        '@type': 'Service',
        '@id': `${PAGE_URL}#service`,
        name: 'Bail Lawyer in Karachi',
        serviceType:
          'Bail applications (pre-arrest, post-arrest, statutory, protective and bail cancellation)',
        description:
          'Bail lawyer services in Karachi for pre-arrest bail (Section 498 CrPC), post-arrest bail (Section 497 CrPC), statutory bail, protective or transit bail and bail cancellation before Sessions Courts and the Sindh High Court.',
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'City', name: 'Karachi' },
      },
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Bail Lawyer in Karachi | Pre & Post-Arrest Bail',
        description:
          'Experienced bail lawyer in Karachi for pre-arrest, post-arrest and statutory bail before Sessions Courts and Sindh High Court. Call for urgent help.',
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': `${PAGE_URL}#service` },
        author: { '@id': `${PAGE_URL}#lawyer` },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: 'Karachi Law Firms',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Criminal Law',
            item: `${SITE_URL}/service/criminal-law`,
          },
          { '@type': 'ListItem', position: 3, name: 'Bail Lawyer in Karachi', item: PAGE_URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.title,
          acceptedAnswer: { '@type': 'Answer', text: faq.desc },
        })),
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Bail Lawyer Karachi | Pre & Post-Arrest Bail</title>
        <meta
          name="description"
          content="Need a bail lawyer in Karachi? We handle pre-arrest & post-arrest bail at Sessions Court & Sindh High Court. Call for same-day help."
        />
        <script type="application/ld+json">{JSON.stringify(graphSchema)}</script>
      </Helmet>

      {/*
        The URL sits under /service, but the page is filed under Criminal Law
        (the pillar page at /service/criminal-law), so the trail is stated
        rather than derived from the path.
      */}
      <Breadcrumb
        title="Bail Lawyer in Karachi"
        bgUrl="/images/Criminal%20Lawyer.jpg"
        trail={[
          { label: 'Criminal Law', to: '/service/criminal-law' },
          { label: 'Bail Lawyer in Karachi' },
        ]}
      />

      {/* Introduction */}
      <Section pt="140" ptLg="80" pb="60" pbLg="40">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <h1 className="cs_fs_48 cs_fs_lg_30 cs_fw_700 cs_mb_30 text-center">{H1}</h1>
              <p className="cs_fs_18 cs_fs_lg_16 cs_lh_lg cs_mb_30" style={BODY}>
                A bail lawyer in Karachi helps people seek release from custody or protection
                from arrest under Pakistan&apos;s criminal procedure. A bail lawyer reviews the
                FIR, checks the charges, prepares the application and represents the accused
                before the relevant court. The available option depends on the facts, stage and
                applicable law.
              </p>
              <div
                className="cs_mb_30"
                style={{
                  backgroundColor: '#faf9f6',
                  borderLeft: '4px solid #c9a227',
                  borderRadius: '6px',
                  padding: '20px 24px',
                }}
              >
                <p className="cs_fs_20 cs_fs_lg_18 cs_fw_700 cs_mb_10">
                  Need legal assistance with a bail matter?
                </p>
                <p className="cs_fs_17 cs_fs_lg_16 cs_mb_20" style={BODY}>
                  Our criminal law team can review your situation, explain the available legal
                  options and guide you through the bail process.
                </p>
                <div className="d-flex flex-wrap" style={{ gap: '12px' }}>
                  <a href="tel:+923000927678" className={BTN}>
                    <span>Call Now: +92 300 0927678</span>
                  </a>
                  <a href="mailto:info@karachilawfirms.pk" className={BTN}>
                    <span>Email: info@karachilawfirms.pk</span>
                  </a>
                </div>
              </div>
              <div className="text-center">
                <img
                  src={PHOTO}
                  alt="Ashfaq Shah Bukhari, Senior Partner at Karachi Law Firms and bail lawyer in Karachi"
                  width="280"
                  height="280"
                  style={{
                    width: '100%',
                    maxWidth: '280px',
                    height: 'auto',
                    borderRadius: '10px',
                    objectFit: 'cover',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Body */}
      <Section pt="40" ptLg="30" pb="60" pbLg="40" className="bg-gray">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {SECTIONS.map((section) => (
                <div key={section.heading} className="cs_mb_40">
                  <H2>{section.heading}</H2>
                  {section.blocks.map(renderBlock)}
                </div>
              ))}

              <div className="cs_mb_40">
                <H2>Meet Your Bail Lawyer in Karachi</H2>
                <P>
                  The Karachi Law Firms website lists Ashfaq Shah Bukhari as a Senior Partner
                  under its Our Attorneys section. The firm describes its work as including
                  criminal and civil law, bail and trial defence, constitutional advocacy and
                  research-backed legal support.
                </P>
                <H3>Ashfaq Shah Bukhari</H3>
                <div className="row">
                  <div className="col-md-4 col-lg-3 cs_mb_20">
                    <img
                      src={PHOTO}
                      alt="Meet Your Bail Lawyer in Karachi: Ashfaq Shah Bukhari"
                      width="220"
                      height="220"
                      loading="lazy"
                      style={{
                        width: '100%',
                        maxWidth: '220px',
                        height: 'auto',
                        borderRadius: '10px',
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                  <div className="col-md-8 col-lg-9">
                    <p className="cs_fs_18 cs_fw_700 cs_mb_15" style={{ color: '#1f3a5f' }}>
                      Senior Partner, Karachi Law Firms
                    </p>
                    <P>
                      Ashfaq Shah Bukhari is a Senior Partner at Karachi Law Firms. Our team
                      handles criminal and civil cases, including bail and trial defence,
                      constitutional matters and legal research.
                    </P>
                    <P>
                      We believe in client-first advocacy. That means clear explanations,
                      careful legal research and regular updates on your case through our
                      digital case management system. If you or a family member needs help
                      with a bail matter, you can speak to our team directly.
                    </P>
                    <p className="cs_fs_17 cs_fs_lg_16 cs_mb_10" style={BODY}>
                      <strong>Professional details</strong>
                    </p>
                    <List items={PROFESSIONAL_DETAILS} labelled />
                  </div>
                </div>
                <H3>Karachi Law Firms&apos; Published Approach</H3>
                <P>
                  The firm describes its approach as client-first advocacy, research-backed
                  legal strategies and digital transparency through case management.
                </P>
                <P>
                  For further information, visit Karachi Law Firms:{' '}
                  <Link to="/" style={LINK_STYLE}>
                    https://karachilawfirms.pk/
                  </Link>
                </P>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQs */}
      <Section pt="60" ptLg="40" pb="60" pbLg="40">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <H2>Frequently Asked Questions About Bail in Karachi</H2>
              <P>
                These answers cover common questions about bail applications in Pakistan. They
                provide general information about criminal procedure and court processes. The
                correct legal position depends on the facts, applicable legislation and current
                court decisions.
              </P>
              <div className="cs_height_30 cs_height_lg_20" />
              <Accordion data={FAQS} />
            </div>
          </div>
        </div>
      </Section>

      {/* Free legal aid and contact */}
      <Section pt="60" ptLg="40" pb="60" pbLg="40" className="bg-gray">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="cs_mb_40">
                <H2>Free Legal Aid in Sindh</H2>
                <P>
                  People who cannot afford legal assistance may explore available legal aid
                  services. The Legal Aid Society provides access to free legal guidance
                  through its Sindh Legal Advisory Call Center. Contact the service directly to
                  confirm eligibility and the assistance available for your matter.
                </P>
                <p className="cs_fs_17 cs_fs_lg_16 cs_mb_10" style={BODY}>
                  <strong>Sindh Legal Advisory Call Center (SLACC)</strong>
                </p>
                <ul
                  className="cs_fs_17 cs_fs_lg_16 cs_mb_20"
                  style={{ ...BODY, paddingLeft: '22px' }}
                >
                  <li className="cs_mb_10">
                    <strong>Toll-free number:</strong> 0800-70806
                  </li>
                  <li className="cs_mb_10">
                    <strong>Service:</strong> Free legal advice
                  </li>
                  <li className="cs_mb_10">
                    <strong>Availability listed by Legal Aid Society:</strong> 24/7
                  </li>
                  <li className="cs_mb_10">
                    <strong>Website:</strong>{' '}
                    <a
                      href="https://www.las.org.pk/"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      style={LINK_STYLE}
                    >
                      https://www.las.org.pk/
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <H2>Contact a Bail Lawyer in Karachi</H2>
                <P>
                  If you or a family member is facing a criminal case, contact Karachi Law Firms
                  to discuss the available legal options. Share the FIR and relevant case
                  details so the legal team can understand the matter.
                </P>
                <P>
                  The firm&apos;s website invites visitors to schedule a free consultation.
                  Contact the office to confirm availability and the arrangements for your bail
                  matter.
                </P>
                <H3>Contact Details</H3>
                <List items={CONTACT_DETAILS} labelled />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        pt="50"
        ptLg="30"
        pb="50"
        pbLg="30"
        className="background-filled overflow-hidden position-relative"
        style={{
          backgroundImage: 'url("/images/Criminal%20Lawyer.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            zIndex: 1,
          }}
        />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <ContactSectionBottom />
        </div>
      </Section>
    </>
  );
};

export default BailLawyerPage;
