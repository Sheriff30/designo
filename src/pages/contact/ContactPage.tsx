import { useAppTranslation } from '@hooks/shared';

import { ContactForm } from '@views/contact';
import { Leaf, Offices } from '@views/site';

function ContactPage() {
  const { t } = useAppTranslation('site');

  return (
    <>
      <section className="wide-column tablet:rounded-panel bg-peach bloom-in desktop:min-h-120 relative overflow-hidden text-white">
        <img src="/patterns/contact.svg" alt="" className="desktop:-top-40 desktop:start-0 rolling absolute -start-10 -top-40 max-w-none" />
        <div className="desktop:grid-cols-contact desktop:gap-23.75 desktop:py-13.75 desktop:ps-23.75 desktop:pe-23.75 tablet:gap-8 tablet:px-14.5 tablet:py-17.75 relative grid items-center gap-12 px-6 py-18">
          <div className="tablet:text-start text-center">
            <h1 className="type-hero rise-in">{t('contact.title')}</h1>
            <p className="type-body rise-in tablet:mt-8 mt-6 [--step:1]">{t('contact.text')}</p>
          </div>
          <ContactForm />
        </div>
      </section>
      <div className="desktop:pt-40 desktop:pb-40 relative pt-30 pb-30">
        <Leaf className="end-0 -bottom-40 rtl:-scale-x-100" />
        <Offices />
      </div>
    </>
  );
}

export default ContactPage;
