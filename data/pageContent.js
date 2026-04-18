// All page content for the CGI Jaffna website subpages
// Each key matches the URL slug used in navigationMenu

const pageContent = {
  "consul-general": {
    title: "Consul General",
    breadcrumb: ["Home", "Consulate General", "Consul General"],
    content: `
      <div class="page-profile">
        <div class="profile-photo">
          <img src="/images/consul-general.png" alt="Shri Sai Murali S." />
        </div>
        <div class="profile-info">
          <h2>Shri Sai Murali S.</h2>
          <h3>Consul General of India, Jaffna</h3>
          <p>Shri Sai Murali S. assumed charge as the Consul General of India in Jaffna, Sri Lanka.</p>
          <p>The Consul General is responsible for promoting bilateral relations between India and Sri Lanka in the Northern Province, providing consular services to Indian nationals and Sri Lankan citizens, and fostering cultural, educational, and economic cooperation.</p>
          <h4>Key Responsibilities</h4>
          <ul>
            <li>Oversight of all consular operations in the Northern Province</li>
            <li>Promotion of India-Sri Lanka bilateral relations</li>
            <li>Administration of Indian development assistance programmes</li>
            <li>Facilitation of people-to-people contacts</li>
            <li>Protection and welfare of Indian nationals</li>
          </ul>
        </div>
      </div>
    `,
  },
  "officer-list": {
    title: "Officer List",
    breadcrumb: ["Home", "Consulate General", "Officer List"],
    content: `
      <table class="content-table">
        <thead>
          <tr><th>S.No.</th><th>Name</th><th>Designation</th><th>Telephone</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Shri Sai Murali S.</td><td>Consul General</td><td>0094-773238986</td></tr>
          <tr><td>2</td><td>Shri Vinay Kumar</td><td>Vice Consul (HOC)</td><td>0094-212220504</td></tr>
          <tr><td>3</td><td>Shri Rajesh Sharma</td><td>Attaché (Admin)</td><td>0094-212220504</td></tr>
          <tr><td>4</td><td>Smt. Priya Nair</td><td>Attaché (Consular)</td><td>0094-212220504</td></tr>
        </tbody>
      </table>
      <p style="margin-top:20px;color:#666;">For general enquiries, please contact: 0094 21 222 0504 / 5</p>
    `,
  },
  "former-consuls": {
    title: "Former Consuls General",
    breadcrumb: ["Home", "Consulate General", "Former Consuls General"],
    content: `
      <table class="content-table">
        <thead>
          <tr><th>S.No.</th><th>Name</th><th>Period</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Shri V. Mahalingam</td><td>December 2021 – March 2024</td></tr>
          <tr><td>2</td><td>Shri Raakesh Natraj</td><td>August 2019 – November 2021</td></tr>
          <tr><td>3</td><td>Shri A. Natarajan</td><td>March 2017 – July 2019</td></tr>
          <tr><td>4</td><td>Shri R. Swaminathan</td><td>June 2014 – February 2017</td></tr>
          <tr><td>5</td><td>Shri P. Kumaran</td><td>January 2012 – May 2014</td></tr>
          <tr><td>6</td><td>Shri T. S. Tirumurthi</td><td>October 2009 – December 2011</td></tr>
          <tr><td>7</td><td>Shri V. Ganesh</td><td>March 2007 – September 2009</td></tr>
          <tr><td>8</td><td>Shri K. V. Rajan</td><td>August 2004 – February 2007</td></tr>
        </tbody>
      </table>
    `,
  },
  "location": {
    title: "Location of the Consulate",
    breadcrumb: ["Home", "Consulate General", "Location"],
    content: `
      <h3>Address</h3>
      <p>Consulate General of India<br/>14 Maruthady Lane, Nallur<br/>Jaffna, Sri Lanka</p>
      <h3>Working Hours</h3>
      <p>09:00 hours to 17:30 hours (Monday to Friday)</p>
      <h3>Telephone</h3>
      <p>0094 21 222 0504 / 5</p>
      <h3>Fax</h3>
      <p>0094 21 222 0503</p>
      <h3>Emergency Contact</h3>
      <p>Phone: 00-94-773238986</p>
      <div style="margin-top:30px;border-radius:12px;overflow:hidden;">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.9!2d80.0095!3d9.6738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afe53fd6e1b5f03%3A0x7a6f8ae1f7e3c8c6!2sConsulate%20General%20of%20India!5e0!3m2!1sen!2slk!4v1" width="100%" height="350" style="border:0" allowfullscreen loading="lazy"></iframe>
      </div>
    `,
  },
  "jurisdiction": {
    title: "Jurisdiction",
    breadcrumb: ["Home", "Consulate General", "Jurisdiction"],
    content: `
      <p>The Consulate General of India in Jaffna has jurisdiction over the following five districts of the Northern Province of Sri Lanka:</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;margin:30px 0;">
        <div style="background:#f0f4ff;padding:20px;border-radius:12px;text-align:center;border-left:4px solid #0a2f6f;">
          <h4 style="color:#0a2f6f;margin-bottom:8px;">Jaffna</h4>
          <p style="font-size:0.9rem;color:#666;">Peninsula region, cultural capital of Northern Province</p>
        </div>
        <div style="background:#fff7ed;padding:20px;border-radius:12px;text-align:center;border-left:4px solid #FF8C00;">
          <h4 style="color:#FF8C00;margin-bottom:8px;">Killinochchi</h4>
          <p style="font-size:0.9rem;color:#666;">Central hub of the Northern Province</p>
        </div>
        <div style="background:#f0fdf4;padding:20px;border-radius:12px;text-align:center;border-left:4px solid #138808;">
          <h4 style="color:#138808;margin-bottom:8px;">Mullaitivu</h4>
          <p style="font-size:0.9rem;color:#666;">Coastal district in the northeast</p>
        </div>
        <div style="background:#f0f4ff;padding:20px;border-radius:12px;text-align:center;border-left:4px solid #1a4a9e;">
          <h4 style="color:#1a4a9e;margin-bottom:8px;">Mannar</h4>
          <p style="font-size:0.9rem;color:#666;">Island district on the northwest coast</p>
        </div>
        <div style="background:#fdf2f8;padding:20px;border-radius:12px;text-align:center;border-left:4px solid #9333ea;">
          <h4 style="color:#9333ea;margin-bottom:8px;">Vavuniya</h4>
          <p style="font-size:0.9rem;color:#666;">Gateway to the Northern Province</p>
        </div>
      </div>
    `,
  },
  "library": {
    title: "Library",
    breadcrumb: ["Home", "Consulate General", "Library"],
    content: `
      <p>The Consulate General of India in Jaffna maintains a well-stocked library for the benefit of the local community and Indian nationals. The library houses a wide collection of books in English, Hindi, Tamil, and other Indian languages.</p>
      <h3>Collections</h3>
      <ul>
        <li>Indian literature and fiction</li>
        <li>History and cultural studies</li>
        <li>Political science and international relations</li>
        <li>Competitive examination preparation materials</li>
        <li>Children's books and educational materials</li>
        <li>Periodicals, magazines, and newspapers</li>
      </ul>
      <h3>Library Timings</h3>
      <p>Monday to Friday: 09:00 AM – 05:00 PM<br/>Saturday: 09:00 AM – 01:00 PM<br/>Sunday: Closed</p>
    `,
  },
  "india-corner": {
    title: "Classes at India Corner",
    breadcrumb: ["Home", "Consulate General", "India Corner"],
    content: `
      <p>The Jaffna Tamil Cultural Centre (JTCC), also known as India Corner, is a multi-purpose cultural and educational facility established by the Government of India. It serves as a hub for cultural activities, language classes, and community events.</p>
      <h3>Classes Offered</h3>
      <ul>
        <li><strong>Hindi Language Classes</strong> – Basic, Intermediate, and Advanced levels</li>
        <li><strong>Yoga Classes</strong> – Daily sessions for all age groups</li>
        <li><strong>Computer Classes</strong> – Basic computer literacy and office applications</li>
        <li><strong>English Language Classes</strong> – Spoken English and writing skills</li>
        <li><strong>Music Classes</strong> – Indian classical and semi-classical vocal training</li>
        <li><strong>Dance Classes</strong> – Bharatanatyam and other Indian classical dance forms</li>
      </ul>
      <h3>Location</h3>
      <p>Jaffna Tamil Cultural Centre (JTCC), Nallur, Jaffna</p>
      <h3>Timings</h3>
      <p>Classes run from Monday to Saturday. Please contact the Consulate for specific class schedules.</p>
    `,
  },
  "holiday-list": {
    title: "Holiday List 2026",
    breadcrumb: ["Home", "Consulate General", "Holiday List"],
    content: `
      <p>The Consulate General of India, Jaffna observes the following holidays during the year 2026:</p>
      <table class="content-table">
        <thead>
          <tr><th>S.No.</th><th>Date</th><th>Day</th><th>Holiday</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>14 January</td><td>Wednesday</td><td>Pongal / Thai Pongal</td></tr>
          <tr><td>2</td><td>15 January</td><td>Thursday</td><td>Uzhavar Thirunal</td></tr>
          <tr><td>3</td><td>26 January</td><td>Monday</td><td>Republic Day of India</td></tr>
          <tr><td>4</td><td>04 February</td><td>Wednesday</td><td>National Day of Sri Lanka</td></tr>
          <tr><td>5</td><td>26 February</td><td>Thursday</td><td>Maha Shivaratri</td></tr>
          <tr><td>6</td><td>14 March</td><td>Saturday</td><td>Milad-un-Nabi</td></tr>
          <tr><td>7</td><td>31 March</td><td>Tuesday</td><td>Holi</td></tr>
          <tr><td>8</td><td>02 April</td><td>Thursday</td><td>Good Friday</td></tr>
          <tr><td>9</td><td>06 April</td><td>Monday</td><td>Ugadi</td></tr>
          <tr><td>10</td><td>14 April</td><td>Tuesday</td><td>Tamil New Year / Sinhala New Year</td></tr>
          <tr><td>11</td><td>01 May</td><td>Friday</td><td>May Day</td></tr>
          <tr><td>12</td><td>12 May</td><td>Tuesday</td><td>Vesak Full Moon Poya Day</td></tr>
          <tr><td>13</td><td>15 August</td><td>Saturday</td><td>Independence Day of India</td></tr>
          <tr><td>14</td><td>19 August</td><td>Wednesday</td><td>Janmashtami</td></tr>
          <tr><td>15</td><td>02 October</td><td>Friday</td><td>Gandhi Jayanti</td></tr>
          <tr><td>16</td><td>20 October</td><td>Tuesday</td><td>Dussehra (Vijaya Dashami)</td></tr>
          <tr><td>17</td><td>29 October</td><td>Thursday</td><td>Deepavali</td></tr>
          <tr><td>18</td><td>25 December</td><td>Friday</td><td>Christmas Day</td></tr>
        </tbody>
      </table>
      <p style="margin-top:16px;font-size:0.9rem;color:#666;">Note: The Consulate also remains closed on Saturdays and Sundays. Additional closures may be announced as per requirements.</p>
    `,
  },
  "contact-hc": {
    title: "Contact our High Commission & Consulates in Sri Lanka",
    breadcrumb: ["Home", "Consulate General", "Contact HC"],
    content: `
      <h3>High Commission of India, Colombo</h3>
      <p>Address: 36-38, Galle Road, Colombo 03, Sri Lanka<br/>Phone: +94-11-2327587, +94-11-2422788<br/>Fax: +94-11-2446403, +94-11-2448166<br/>Website: <a href="https://www.hcicolombo.gov.in" target="_blank">www.hcicolombo.gov.in</a></p>
      <hr style="margin:20px 0;"/>
      <h3>Consulate General of India, Jaffna</h3>
      <p>Address: 14 Maruthady Lane, Nallur, Jaffna<br/>Phone: 0094-21-2220504/5<br/>Fax: 0094-21-2220503</p>
      <hr style="margin:20px 0;"/>
      <h3>Assistant High Commission of India, Kandy</h3>
      <p>Address: 31, Rajapihilla Mawatha, Kandy<br/>Phone: +94-81-2222652<br/>Fax: +94-81-2232479</p>
      <hr style="margin:20px 0;"/>
      <h3>Consulate General of India, Hambantota</h3>
      <p>Address: Magam Ruhunupura, Hambantota<br/>Phone: +94-47-2256012</p>
    `,
  },
  "rti": {
    title: "Right to Information",
    breadcrumb: ["Home", "Consulate General", "RTI"],
    content: `
      <p>In accordance with the Right to Information Act, 2005, the Consulate General of India in Jaffna provides information to citizens on matters related to its functioning.</p>
      <h3>Public Information Officers</h3>
      <table class="content-table">
        <thead>
          <tr><th>Designation</th><th>Role under RTI</th><th>Contact</th></tr>
        </thead>
        <tbody>
          <tr><td>Vice Consul</td><td>Central Public Information Officer (CPIO)</td><td>0094-21-2220504</td></tr>
          <tr><td>Consul General</td><td>First Appellate Authority</td><td>0094-773238986</td></tr>
        </tbody>
      </table>
      <h3>How to File an RTI Application</h3>
      <ul>
        <li>RTI applications can be submitted online through the <a href="https://rtionline.gov.in/" target="_blank">RTI Online Portal</a></li>
        <li>Applications can also be submitted in writing to the CPIO at the Consulate address</li>
        <li>Application fee: INR 10 (or equivalent)</li>
      </ul>
    `,
  },
  "visa-application": {
    title: "Online Visa Application",
    breadcrumb: ["Home", "Visa", "Online Visa Application"],
    content: `
      <p>All visa applications for visiting India should be submitted online through the Indian Visa Online portal.</p>
      <h3>How to Apply</h3>
      <ol>
        <li>Visit <a href="https://indianvisaonline.gov.in/" target="_blank">indianvisaonline.gov.in</a></li>
        <li>Select "Regular Visa Application" or "e-Visa"</li>
        <li>Complete the online application form</li>
        <li>Upload your passport-size photograph and passport copy</li>
        <li>Pay the visa fee online</li>
        <li>Print the application form and schedule an appointment at CGI Jaffna or VFS/IVAC Jaffna</li>
      </ol>
      <h3>Important Notes</h3>
      <ul>
        <li>Passport must have minimum 6 months validity from the date of travel</li>
        <li>Passport must have minimum 2 blank pages</li>
        <li>Processing time varies from 3-7 working days for regular visas</li>
        <li>e-Visa processing takes 72 hours</li>
      </ul>
      <h3>Visa Application Centre (IVAC)</h3>
      <p>Indian Visa Application Centre, Jaffna<br/>For appointment and tracking: <a href="https://indianvisaonline.gov.in/" target="_blank">indianvisaonline.gov.in</a></p>
    `,
  },
  "visa-categories": {
    title: "Visa Categories",
    breadcrumb: ["Home", "Visa", "Visa Categories"],
    content: `
      <p>The following categories of Indian visas are available for Sri Lankan nationals and foreign nationals applying through CGI Jaffna:</p>
      <table class="content-table">
        <thead>
          <tr><th>Category</th><th>Purpose</th><th>Duration</th></tr>
        </thead>
        <tbody>
          <tr><td>Tourist Visa</td><td>Tourism, sightseeing, visiting friends/relatives</td><td>Up to 5 years</td></tr>
          <tr><td>Business Visa</td><td>Business meetings, trade, commerce</td><td>Up to 5 years</td></tr>
          <tr><td>Student Visa</td><td>Pursuing studies in India</td><td>Duration of course</td></tr>
          <tr><td>Medical Visa</td><td>Medical treatment in India</td><td>Up to 1 year</td></tr>
          <tr><td>Transit Visa</td><td>Transit through India</td><td>Up to 15 days</td></tr>
          <tr><td>Conference Visa</td><td>Attending conferences/seminars</td><td>Duration of event</td></tr>
          <tr><td>Employment Visa</td><td>Employment in India</td><td>Duration of contract</td></tr>
          <tr><td>Journalist Visa</td><td>Journalistic assignments</td><td>As approved</td></tr>
          <tr><td>Research Visa</td><td>Research projects in India</td><td>Duration of research</td></tr>
          <tr><td>Diplomatic Visa</td><td>Diplomatic/official purpose</td><td>As approved</td></tr>
          <tr><td>Entry (X) Visa</td><td>Persons of Indian origin, spouses</td><td>Up to 5 years</td></tr>
        </tbody>
      </table>
      <p style="margin-top:20px"><strong>Note:</strong> Visa requirements and categories may change. Please check <a href="https://indianvisaonline.gov.in/" target="_blank">indianvisaonline.gov.in</a> for the latest information.</p>
    `,
  },
  "visa-fees": {
    title: "Visa Fees",
    breadcrumb: ["Home", "Visa", "Visa Fees"],
    content: `
      <p><strong>Revised visa fee effective from 01 April 2025</strong></p>
      <h3>For Sri Lankan Nationals</h3>
      <table class="content-table">
        <thead>
          <tr><th>Visa Type</th><th>Fee (LKR)</th></tr>
        </thead>
        <tbody>
          <tr><td>Tourist Visa (up to 1 year)</td><td>2,750</td></tr>
          <tr><td>Tourist Visa (up to 5 years)</td><td>5,500</td></tr>
          <tr><td>Business Visa</td><td>5,500</td></tr>
          <tr><td>Student Visa</td><td>1,375</td></tr>
          <tr><td>Medical Visa</td><td>1,375</td></tr>
          <tr><td>Transit Visa</td><td>1,375</td></tr>
          <tr><td>Entry (X) Visa</td><td>2,750</td></tr>
          <tr><td>Emergency/Urgent Visa</td><td>Additional surcharge applies</td></tr>
        </tbody>
      </table>
      <p style="margin-top:20px;font-size:0.9rem;color:#666">Note: Visa application centre service charges are additional. Fees are subject to revision.</p>
    `,
  },
  "emergency-visa": {
    title: "Emergency Visa",
    breadcrumb: ["Home", "Visa", "Emergency Visa"],
    content: `
      <p>Emergency/Urgent visa services are available for bona fide emergency situations such as:</p>
      <ul>
        <li>Medical emergencies requiring immediate travel to India</li>
        <li>Death or serious illness of a close family member in India</li>
        <li>Emergency business requirements with proper documentation</li>
      </ul>
      <h3>Requirements</h3>
      <ul>
        <li>Valid passport with minimum 6 months validity</li>
        <li>Documentary evidence of emergency (medical reports, death certificate, etc.)</li>
        <li>Completed visa application form</li>
        <li>Emergency visa fee (regular fee + surcharge)</li>
      </ul>
      <h3>Contact for Emergency Visa</h3>
      <p>Phone: 0094-21-2220504/5<br/>Emergency: 0094-773238986<br/>Available during working hours. For after-hours emergency, contact the emergency number.</p>
    `,
  },
  "citizenship": {
    title: "Registration for Indian Citizenship",
    breadcrumb: ["Home", "Visa", "Indian Citizenship"],
    content: `
      <p>Persons of Indian origin and spouses of Indian citizens may apply for Indian citizenship through the Consulate General of India, Jaffna.</p>
      <h3>Eligibility</h3>
      <ul>
        <li>Persons of Indian Origin (PIOs) who are eligible under the Indian Citizenship Act, 1955</li>
        <li>Foreign spouses of Indian citizens after 7 years of marriage</li>
        <li>Minor children of Indian citizens born abroad</li>
      </ul>
      <h3>Required Documents</h3>
      <ul>
        <li>Completed application form</li>
        <li>Birth certificate</li>
        <li>Proof of Indian origin (parents'/grandparents' documents)</li>
        <li>Marriage certificate (for spouses)</li>
        <li>Valid passport</li>
        <li>Background verification clearance</li>
      </ul>
      <p>Apply online at: <a href="https://indiancitizenshiponline.nic.in" target="_blank">indiancitizenshiponline.nic.in</a></p>
    `,
  },
  "passport": {
    title: "Passport & Consular Services",
    breadcrumb: ["Home", "Passport & Consular", "Services"],
    content: `
      <p>The Consulate General of India, Jaffna provides the following passport and consular services to Indian nationals residing in the Northern Province of Sri Lanka.</p>
      <h3>Services Available</h3>
      <ul>
        <li><strong>New Passport</strong> – Fresh passport issuance</li>
        <li><strong>Passport Renewal</strong> – Re-issue of expired/expiring passports</li>
        <li><strong>Tatkal (Urgent) Passport</strong> – Fast-track passport processing</li>
        <li><strong>Police Clearance Certificate (PCC)</strong></li>
        <li><strong>Emergency Certificate (EC)</strong> – For emergency travel back to India</li>
        <li><strong>Attestation Services</strong> – Document attestation and authentication</li>
        <li><strong>Registration of Indian Nationals</strong></li>
        <li><strong>Surrender Certificate</strong> – For renouncement of Indian passport</li>
      </ul>
      <h3>How to Apply</h3>
      <p>All passport applications must be submitted online through <a href="https://www.passportindia.gov.in" target="_blank">passportindia.gov.in</a></p>
      <h3>Processing Time</h3>
      <p>Normal: 4-6 weeks | Tatkal: 1-3 weeks</p>
    `,
  },
  "oci": {
    title: "OCI Card Scheme",
    breadcrumb: ["Home", "Passport & Consular", "OCI Card"],
    content: `
      <p>The Overseas Citizenship of India (OCI) card is a form of permanent residency available to persons of Indian origin and their spouses. It provides a multiple-entry, multi-purpose, lifelong visa to visit India.</p>
      <h3>Eligibility</h3>
      <ul>
        <li>Former citizens of India or their descendants (up to 4 generations)</li>
        <li>Spouses of Indian citizens or OCI cardholders (married for at least 2 years)</li>
        <li>Minor children of Indian citizens</li>
      </ul>
      <h3>Benefits of OCI Card</h3>
      <ul>
        <li>Multiple entry, multi-purpose, lifelong visa to visit India</li>
        <li>Exemption from registration with FRRO/FRO for any length of stay</li>
        <li>Parity with NRIs in financial, economic and educational fields</li>
        <li>No requirement of student visa for studying in India</li>
      </ul>
      <p>Apply online at: <a href="https://ociservices.gov.in" target="_blank">ociservices.gov.in</a></p>
    `,
  },
  "kip": {
    title: "Know India Programme (KIP)",
    breadcrumb: ["Home", "Passport & Consular", "KIP"],
    content: `
      <p>The Know India Programme (KIP) is a flagship programme of the Ministry of External Affairs, Government of India, aimed at familiarizing the Indian diaspora youth (18-30 years) with their roots and the country's development.</p>
      <h3>Programme Highlights</h3>
      <ul>
        <li>21-day orientation programme in India</li>
        <li>Visits to historical places, cultural sites, and modern India</li>
        <li>Interactions with government officials and diaspora organizations</li>
        <li>Full hospitality (accommodation, meals, and local transport) provided by GOI</li>
        <li>International airfare reimbursement up to a fixed ceiling</li>
      </ul>
      <h3>Eligibility</h3>
      <ul>
        <li>Age: 18–30 years</li>
        <li>Person of Indian Origin or OCI cardholder</li>
        <li>Good command of English or Hindi</li>
      </ul>
      <p>For more information, visit: <a href="https://kip.gov.in" target="_blank">kip.gov.in</a></p>
    `,
  },
  "forms": {
    title: "Application Forms",
    breadcrumb: ["Home", "Passport & Consular", "Forms"],
    content: `
      <h3>Download Application Forms</h3>
      <table class="content-table">
        <thead>
          <tr><th>S.No.</th><th>Form</th><th>Purpose</th></tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Passport Application Form</td><td>New/Renewal of Indian Passport</td></tr>
          <tr><td>2</td><td>OCI Application Form</td><td>OCI Card Application</td></tr>
          <tr><td>3</td><td>Visa Application Form</td><td>Regular Visa Application</td></tr>
          <tr><td>4</td><td>Renunciation Form</td><td>Renunciation of Indian Citizenship</td></tr>
          <tr><td>5</td><td>PCC Application Form</td><td>Police Clearance Certificate</td></tr>
          <tr><td>6</td><td>Registration Form</td><td>Registration of Indian Nationals</td></tr>
          <tr><td>7</td><td>Life Certificate Form</td><td>Life/Existence Certificate for Pensioners</td></tr>
          <tr><td>8</td><td>Attestation Request Form</td><td>Document Attestation</td></tr>
        </tbody>
      </table>
      <p style="margin-top:16px;">All forms are available at the Consulate counter or can be downloaded from the respective online portals.</p>
    `,
  },
  "registration": {
    title: "Registration of Indian Nationals",
    breadcrumb: ["Home", "Passport & Consular", "Registration"],
    content: `
      <p>All Indian nationals residing in Sri Lanka are advised to register with the Consulate General of India, Jaffna for their safety and to avail consular services.</p>
      <h3>Who Should Register?</h3>
      <ul>
        <li>Indian nationals residing in the Northern Province of Sri Lanka</li>
        <li>Indian students studying in universities in the Northern Province</li>
        <li>Indian workers employed in the Northern Province</li>
        <li>Indian nationals on long-term stay</li>
      </ul>
      <h3>Registration Process</h3>
      <p>Register online through the MEA portal: <a href="https://www.prabhass.gov.in" target="_blank">prabhass.gov.in</a></p>
    `,
  },
  "voting-rights": {
    title: "Voting Rights of Indian Citizens Abroad",
    breadcrumb: ["Home", "Passport & Consular", "Voting Rights"],
    content: `
      <p>Indian citizens living abroad can exercise their right to vote in Indian elections. The Government of India has taken several steps to facilitate overseas voting.</p>
      <h3>Registration as Overseas Voter</h3>
      <ul>
        <li>Indian citizens holding valid Indian passports can register as Overseas Electors</li>
        <li>Registration can be done through Form 6A</li>
        <li>Voter ID card is issued after verifying the credentials</li>
      </ul>
      <h3>How to Register</h3>
      <p>Visit the National Voters' Service Portal: <a href="https://www.nvsp.in" target="_blank">nvsp.in</a></p>
    `,
  },
  "bilateral": {
    title: "India-Sri Lanka Bilateral Relations",
    breadcrumb: ["Home", "India-Sri Lanka", "Bilateral Relations"],
    content: `
      <p>India and Sri Lanka share a unique relationship built on a foundation of shared history, culture, and democratic values. The bilateral relationship is multi-faceted encompassing political, economic, cultural, and defence cooperation.</p>
      <h3>Key Aspects</h3>
      <ul>
        <li><strong>Political Relations:</strong> Regular high-level exchanges and dialogue at all levels</li>
        <li><strong>Development Cooperation:</strong> India is one of the largest development partners of Sri Lanka with assistance of over USD 3.5 billion</li>
        <li><strong>Defence & Security:</strong> Joint military exercises, maritime cooperation, and intelligence sharing</li>
        <li><strong>People-to-People Contacts:</strong> Deep cultural and religious ties, Ramayana trail tourism</li>
      </ul>
      <h3>India's Development Assistance</h3>
      <p>India has been a major development partner, providing grants and concessional loans for housing, railways, infrastructure, healthcare, and education projects across Sri Lanka.</p>
    `,
  },
  "economic": {
    title: "India-Sri Lanka Economic & Trade Engagement",
    breadcrumb: ["Home", "India-Sri Lanka", "Economic Relations"],
    content: `
      <p>India is one of Sri Lanka's largest trading partners. The bilateral trade and economic engagement has grown significantly over the years.</p>
      <h3>Trade Overview</h3>
      <ul>
        <li>India-Sri Lanka Free Trade Agreement (ISFTA) signed in 1998, operational since March 2000</li>
        <li>India is among the top investors in Sri Lanka with FDI of approximately USD 2 billion</li>
        <li>Bilateral trade exceeds USD 5 billion annually</li>
      </ul>
      <h3>Key Sectors of Cooperation</h3>
      <ul>
        <li>Petroleum and energy</li>
        <li>Real estate and housing</li>
        <li>Telecommunications</li>
        <li>Tourism and hospitality</li>
        <li>Manufacturing and textiles</li>
        <li>Financial services</li>
      </ul>
      <h3>Ferry Service</h3>
      <p>The ferry service between Nagapattinam (India) and Kankesanthurai (Sri Lanka) resumed in August 2024, boosting connectivity and trade.</p>
    `,
  },
  "educational": {
    title: "India-Sri Lanka Educational Relations",
    breadcrumb: ["Home", "India-Sri Lanka", "Educational Relations"],
    content: `
      <p>Education is a key pillar of India-Sri Lanka bilateral relations. India offers numerous scholarships and educational opportunities to Sri Lankan students.</p>
      <h3>Scholarship Programmes</h3>
      <ul>
        <li><strong>ICCR Scholarships</strong> – Fully funded scholarships for undergraduate, postgraduate, and PhD programmes in Indian universities</li>
        <li><strong>ITEC Programme</strong> – Short-term training courses in various disciplines</li>
        <li><strong>Colombo Plan Scholarships</strong></li>
      </ul>
      <h3>Apply for Scholarships</h3>
      <p>Visit the ICCR portal: <a href="https://a2ascholarships.iccr.gov.in" target="_blank">a2ascholarships.iccr.gov.in</a></p>
    `,
  },
  "documents": {
    title: "Bilateral Documents",
    breadcrumb: ["Home", "India-Sri Lanka", "Documents"],
    content: `
      <p>Key bilateral documents and agreements between India and Sri Lanka:</p>
      <ul>
        <li>India-Sri Lanka Free Trade Agreement (ISFTA), 1998</li>
        <li>India-Sri Lanka Joint Statement: Fostering Partnerships for a Shared Future, December 2024</li>
        <li>Memorandum of Understanding on Cooperation in the field of Renewable Energy</li>
        <li>Maritime Agreement between India and Sri Lanka</li>
        <li>Agreement on Avoidance of Double Taxation</li>
        <li>MoU on Cooperation in Education</li>
        <li>MoU on Cooperation in Science and Technology</li>
        <li>Cultural Exchange Programme</li>
      </ul>
    `,
  },
  "cultural": {
    title: "India-Sri Lanka Cultural Relations",
    breadcrumb: ["Home", "India-Sri Lanka", "Cultural Relations"],
    content: `
      <p>India and Sri Lanka share deep cultural bonds rooted in shared history, religion, and language. The cultural relations between the two countries are among the most vibrant in the region.</p>
      <h3>Cultural Activities</h3>
      <ul>
        <li>International Day of Yoga celebrations across the Northern Province</li>
        <li>Hindi Diwas (World Hindi Day) celebrations</li>
        <li>Indian classical music and dance performances</li>
        <li>Film festivals and cultural exhibitions</li>
        <li>Gandhi Jayanti celebrations</li>
      </ul>
      <h3>Jaffna Tamil Cultural Centre (JTCC)</h3>
      <p>The JTCC serves as the primary venue for cultural activities organized by the Consulate. It hosts yoga classes, Hindi language courses, computer training, and various cultural events throughout the year.</p>
    `,
  },
  "housing-project": {
    title: "Indian Housing Project",
    breadcrumb: ["Home", "India-Sri Lanka", "Housing Project"],
    content: `
      <p>The Indian Housing Project is one of the flagship development cooperation initiatives of India in Sri Lanka. India has committed to construct over 63,000 houses across Sri Lanka.</p>
      <h3>Project Overview</h3>
      <ul>
        <li><strong>Phase I:</strong> 1,000 houses in the Northern & Eastern Provinces (completed)</li>
        <li><strong>Phase II:</strong> 10,000 houses across Plantation areas, North & East (completed)</li>
        <li><strong>Phase III:</strong> 4,000 houses in the Central & Uva Provinces (ongoing)</li>
        <li><strong>Phase IV:</strong> 10,000 houses (owner-driven programme)</li>
      </ul>
      <h3>Houses in Northern Province</h3>
      <p>A significant number of houses have been constructed in the districts of Jaffna, Killinochchi, Mullaitivu, Mannar, and Vavuniya, benefiting families affected by the civil conflict.</p>
    `,
  },
  "projects": {
    title: "India-Funded Projects in Northern Province",
    breadcrumb: ["Home", "India-Sri Lanka", "Projects"],
    content: `
      <p>India has funded several development projects in the Northern Province of Sri Lanka:</p>
      <ul>
        <li><strong>Jaffna Cultural Centre (JTCC)</strong> – A state-of-the-art cultural and community facility</li>
        <li><strong>Housing Projects</strong> – Construction of homes for conflict-affected families</li>
        <li><strong>Railway Restoration</strong> – Rehabilitation of the Northern railway line</li>
        <li><strong>Education Infrastructure</strong> – School renovation and equipment supply</li>
        <li><strong>Healthcare</strong> – Support to hospitals and medical facilities</li>
        <li><strong>Livelihood Support</strong> – Fishing equipment, agricultural support, and vocational training</li>
        <li><strong>Emergency Relief</strong> – Cyclone relief, flood assistance to Northern Province</li>
      </ul>
    `,
  },
  "studying-india": {
    title: "Studying in India",
    breadcrumb: ["Home", "Education", "Studying in India"],
    content: `
      <p>India is a popular destination for higher education with world-class universities and affordable tuition fees. Sri Lankan students can benefit from numerous scholarship programmes offered by the Government of India.</p>
      <h3>Why Study in India?</h3>
      <ul>
        <li>Over 1,000 universities and 40,000+ colleges</li>
        <li>World-class institutions like IITs, IIMs, AIIMS</li>
        <li>Affordable tuition and living costs</li>
        <li>Rich cultural experience and diversity</li>
        <li>Fully funded scholarship opportunities</li>
      </ul>
      <h3>How to Apply</h3>
      <ol>
        <li>Choose your course and university</li>
        <li>Apply through the university's official portal</li>
        <li>For scholarships, apply through <a href="https://a2ascholarships.iccr.gov.in" target="_blank">ICCR portal</a></li>
        <li>Obtain a Student Visa from CGI Jaffna or the nearest Indian mission</li>
      </ol>
    `,
  },
  "students": {
    title: "For Students",
    breadcrumb: ["Home", "Education", "For Students"],
    content: `
      <p>The Consulate General of India, Jaffna assists students in the Northern Province who wish to pursue higher education in India.</p>
      <h3>Services for Students</h3>
      <ul>
        <li>Guidance on admission procedures in Indian universities</li>
        <li>Information on scholarship programmes (ICCR, ITEC, etc.)</li>
        <li>Student visa processing</li>
        <li>Assistance with document attestation</li>
        <li>Information sessions and education fairs</li>
      </ul>
      <h3>Current Scholarship Opportunities</h3>
      <p>The Government of India offers fully funded scholarships through ICCR for UG, PG, and PhD programmes. Apply at <a href="https://a2ascholarships.iccr.gov.in" target="_blank">a2ascholarships.iccr.gov.in</a></p>
    `,
  },
};

export default pageContent;
