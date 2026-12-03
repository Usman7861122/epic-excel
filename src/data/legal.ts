// Legal page copy. Plain-English drafts for Epic Excel Pain Consultants.
// TODO: have the clinic's attorney and HIPAA privacy officer review every page before launch.
import { site } from './site';

export const legalUpdated = 'December 3, 2026';
const a = site.address;
const addr = `${a.street}, ${a.city}, ${a.state} ${a.zip}`;
const contact = `${site.name}, ${addr}. Phone ${site.phone}. Email ${site.email}.`;

export type LegalSection = { h: string; p?: string[]; ul?: string[] };
export type LegalDoc = { slug: string; title: string; short: string; lede: string; sections: LegalSection[] };

export const legalDocs: LegalDoc[] = [
  {
    slug: 'privacy', title: 'Privacy Policy', short: 'How we handle information from this website',
    lede: 'This policy explains what information we collect on this website, how we use it and the choices you have.',
    sections: [
      { h: 'Who we are', p: [`This website is run by ${site.name}, a pain management practice at ${addr}.`, 'This policy covers the website. How we protect the health information in your medical record is described in our Notice of Privacy Practices.'] },
      { h: 'What we collect', ul: ['Details you send us, such as your name, phone number, email and message in a contact or referral form.', 'Basic technical data, such as browser type, device, pages visited and approximate location, collected with cookies and similar tools if you allow them.', 'Cookie choices you make on this site.'] },
      { h: 'Please do not send medical details through the website', p: ['Web forms and email are not a safe way to share private health information. Please call us for anything about your care. Never use the website for an emergency. Call 911.'] },
      { h: 'How we use it', ul: ['To answer your questions and set up appointments.', 'To handle referrals from other providers.', 'To keep the website safe and working well.', 'To understand how the site is used so we can improve it, if you allow analytics cookies.'] },
      { h: 'Cookies', p: ['We use necessary cookies to run the site. We use other cookies only if you agree. You can change your choice at any time from the cookie settings link in the footer. See our Cookie Policy for details.'] },
      { h: 'Sharing', p: ['We do not sell your personal information. We share it only with service providers that help us run the website and our office, when the law requires it, or with your permission.'] },
      { h: 'How long we keep it', p: ['We keep website messages only as long as needed to answer you and meet legal and office record rules.'] },
      { h: 'Your choices', ul: ['Ask what information we hold about you from this website.', 'Ask us to correct or delete it, unless we must keep it by law.', 'Turn off non-essential cookies at any time.'] },
      { h: 'Children', p: ['This website is not meant for children under 13, and we do not knowingly collect their information online.'] },
      { h: 'Security', p: ['We use reasonable safeguards. No website can be fully secure, so please share only what is needed.'] },
      { h: 'Changes', p: [`We may update this policy. The date at the top shows the latest update (${legalUpdated}).`] },
      { h: 'Contact us', p: [contact] },
    ],
  },
  {
    slug: 'terms', title: 'Terms of Use', short: 'The rules for using this website',
    lede: 'By using this website you agree to these terms. If you do not agree, please do not use the site.',
    sections: [
      { h: 'About this site', p: [`This website is provided by ${site.name}. It gives general information about our practice and services.`] },
      { h: 'Not medical advice', p: ['Content on this site is for general information only. It is not medical advice, a diagnosis or a treatment plan. Always talk with a doctor about your own health. See our Medical Disclaimer.'] },
      { h: 'No doctor-patient relationship', p: ['Using this website or sending us a message does not create a doctor-patient relationship. That begins only after you are seen by one of our providers.'] },
      { h: 'Emergencies', p: ['Do not use this website for an emergency. Call 911 or go to the nearest emergency room. If you are in crisis, call or text 988.'] },
      { h: 'Using the site', ul: ['Use the site only for lawful purposes.', 'Do not try to break, overload or gain unauthorized access to the site.', 'Do not copy or misuse our content, logos or images.'] },
      { h: 'Our content', p: ['The text, design, logos and images on this site belong to us or our licensors and are protected by law. You may view and print pages for your own personal use.'] },
      { h: 'Links to other sites', p: ['We may link to other websites, such as a patient portal. We do not control them and are not responsible for their content or privacy practices.'] },
      { h: 'No guarantees', p: ['We work to keep the information accurate, but we do not promise it is complete or current. The site is provided as is. Treatment results vary from person to person.'] },
      { h: 'Limit of liability', p: ['To the fullest extent the law allows, we are not responsible for losses that come from using this website or relying on its content.'] },
      { h: 'Governing law', p: ['These terms are governed by the laws of the Commonwealth of Pennsylvania. Any dispute will be handled in the courts that serve Beaver County, Pennsylvania.'] },
      { h: 'Changes', p: [`We may update these terms from time to time. The date at the top shows the latest update (${legalUpdated}).`] },
      { h: 'Contact us', p: [contact] },
    ],
  },
  {
    slug: 'notice-of-privacy-practices', title: 'Notice of Privacy Practices', short: 'How medical information about you may be used and shared (HIPAA)',
    lede: 'This notice describes how medical information about you may be used and shared, and how you can get access to it. Please read it carefully.',
    sections: [
      { h: 'Our promise', p: ['We are required by law to keep your health information private, to give you this notice and to follow the terms of the notice currently in effect. We will tell you if there is a breach that may have exposed your information.'] },
      { h: 'How we may use and share your information', ul: ['Treatment: to care for you and to work with other providers involved in your care.', 'Payment: to bill and receive payment from you or your insurance.', 'Health care operations: to run our practice, review quality and train staff.', 'As required by law, for public health, to prevent a serious threat to health or safety, and for legal proceedings.', 'To report abuse or neglect, or to help with health oversight, law enforcement or organ donation, as the law allows.'] },
      { h: 'Uses that need your written permission', p: ['We need your written permission for most uses of psychotherapy notes, for marketing, and for any sale of your information. Other uses not described here also need your permission. You can take back your permission in writing at any time.'] },
      { h: 'Your rights', ul: ['See and get a copy of your health record.', 'Ask us to correct information you think is wrong.', 'Ask for a list of certain times we shared your information.', 'Ask us to limit how we use or share your information. We may say no, except when you pay in full out of pocket and ask us not to tell your health plan.', 'Ask us to contact you in a certain way or at a certain place.', 'Get a paper copy of this notice at any time.', 'Choose someone to act for you.'] },
      { h: 'Substance use disorder records', p: ['Records of substance use disorder treatment may have extra privacy protections under federal law (42 CFR Part 2). We will explain how those protections apply to you.'] },
      { h: 'Complaints', p: [`If you think your privacy rights were violated, you can contact us at the address below or file a complaint with the U.S. Department of Health and Human Services Office for Civil Rights. We will not retaliate against you for filing a complaint.`] },
      { h: 'Changes to this notice', p: ['We may change this notice and the new notice will apply to all information we hold. The current notice is posted on our website and in our office.'] },
      { h: 'Privacy contact', p: [contact] },
    ],
  },
  {
    slug: 'cookie-policy', title: 'Cookie Policy', short: 'The cookies we use and how to control them',
    lede: 'Cookies are small files saved on your device. This page explains which ones we use and how you can choose.',
    sections: [
      { h: 'Your choice', p: ['When you first visit, a banner lets you accept all, reject non-essential cookies or customize your settings. You can change your choice at any time using the cookie settings link in the footer.'] },
      { h: 'Necessary', p: ['These keep the site working, such as remembering your cookie choice and keeping forms secure. They are always on.'] },
      { h: 'Preferences', p: ['These remember settings that make the site easier to use. They are off unless you agree.'] },
      { h: 'Analytics', p: ['These show us how visitors use the site, such as which pages are popular, so we can improve it. They are off unless you agree.'] },
      { h: 'Marketing', p: ['These help show relevant information about our practice on other sites. They are off unless you agree. We do not use them at this time unless you are told otherwise in the settings.'] },
      { h: 'Control cookies in your browser', p: ['You can also block or delete cookies in your browser settings. Some parts of the site may not work as well if you block necessary cookies.'] },
      { h: 'Contact us', p: [contact] },
    ],
  },
  {
    slug: 'accessibility', title: 'Accessibility Statement', short: 'Our commitment to a site everyone can use',
    lede: 'We want everyone, including people with disabilities, to be able to use our website.',
    sections: [
      { h: 'Our goal', p: ['We work to make this site meet the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. This includes clear text, good color contrast, keyboard use, and text alternatives for images.'] },
      { h: 'What we do', ul: ['Use headings and landmarks so screen readers can move around.', 'Make every control usable with a keyboard.', 'Respect the reduced motion setting on your device.', 'Add descriptions to images.'] },
      { h: 'Known limits', p: ['Some content, such as third-party maps or the patient portal, may not be fully accessible. We are working to improve and will help you another way.'] },
      { h: 'Need help or want to report a problem?', p: [`If you have trouble using any part of this site, tell us and we will help you get the information another way, such as by phone. ${contact}`] },
    ],
  },
  {
    slug: 'medical-disclaimer', title: 'Medical Disclaimer', short: 'Information here is general, not personal medical advice',
    lede: 'Please read this before you rely on anything you see on this website.',
    sections: [
      { h: 'General information only', p: ['The content on this website, including blog posts, exercises and descriptions of treatments, is for general education. It does not replace advice from your doctor.'] },
      { h: 'Talk to your doctor', p: ['Do not start, stop or change any treatment, medicine or exercise because of something you read here. Talk with a qualified health care provider first.'] },
      { h: 'Results vary', p: ['Every person is different. Treatment results, recovery times and risks depend on your health and condition. No result is guaranteed.'] },
      { h: 'Emergencies', p: ['If you think you have a medical emergency, call 911. If you are thinking about harming yourself, call or text 988.'] },
      { h: 'Reviewed content', p: ['We try to keep our information accurate and up to date, but medical knowledge changes. Ask us if you have questions.'] },
      { h: 'Contact us', p: [contact] },
    ],
  },
];
