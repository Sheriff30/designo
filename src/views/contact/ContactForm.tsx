import { type ComponentProps, type FC, useId, useState } from 'react';

import { useForm } from 'react-hook-form';

import { Conditional } from '@components/utils';

import { useSendMessageMutation } from '@hooks/mutations';
import { useAppTranslation } from '@hooks/shared';

import { ErrorIcon } from '@assets/icons';
import { cn } from '@utils';
import { emailRules } from '@pages/auth/fields';
import { siteButton } from '@views/site';

type Values = { name: string; email: string; phone: string; body: string };
type FieldProps = { label: string; error?: string; isLong?: boolean } & ComponentProps<'input'> & ComponentProps<'textarea'>;

const EMPTY: Values = { name: '', email: '', phone: '', body: '' };
const BOX =
  'type-field peer block w-full resize-none border-b border-white bg-transparent ps-4 pb-2.75 text-white caret-white transition-shadow outline-none placeholder:text-white/60 hover:shadow-line focus:shadow-line';

/** The design's field: its name inside the line, what is wrong with it at the end. */
const Field: FC<FieldProps> = ({ label, error, isLong = false, ...props }) => {
  const id = useId();
  const shared = { id, placeholder: label, 'aria-invalid': !!error, 'aria-describedby': error ? `${id}-error` : undefined, ...props };

  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Conditional>
        <Conditional.If condition={isLong}>
          <textarea className={cn(BOX, 'h-25.5', !!error && 'pe-36')} {...shared} />
        </Conditional.If>
        <Conditional.Else>
          <input className={cn(BOX, !!error && 'pe-36')} {...shared} />
        </Conditional.Else>
      </Conditional>
      <Conditional.If condition={!!error}>
        <span id={`${id}-error`} role="alert" className="pointer-events-none absolute end-0 top-0.5 flex items-center gap-2 text-xs italic">
          {error}
          <ErrorIcon className="shrink-0" />
        </span>
      </Conditional.If>
    </div>
  );
};

const newId = () => crypto.randomUUID();
const PHONE = /^\+?[\d\s().-]{5,30}$/;

export const ContactForm: FC = () => {
  const { t } = useAppTranslation('site');
  const send = useSendMessageMutation();
  /** Kept until the message is through, so a second try can't store it twice. */
  const [id, setId] = useState(newId);
  const [sent, setSent] = useState<Values | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ defaultValues: EMPTY });

  const filled = (max: number) => (value: string) =>
    value.trim() ? value.trim().length <= max || t('contact.tooLong') : t('contact.empty');
  const isPhone = (value: string) => !value.trim() || PHONE.test(value.trim()) || t('contact.badPhone');

  const handleSend = (typed: Values) => {
    const values = { name: typed.name.trim(), email: typed.email.trim(), phone: typed.phone.trim(), body: typed.body.trim() };
    send.mutate(
      { id, ...values },
      {
        onSuccess: () => {
          setSent(values);
          setId(newId());
          reset();
        },
      },
    );
  };
  const handleAnother = () => setSent(null);
  const isBusy = (send.error as { message?: string } | null)?.message === 'busy';

  return (
    <Conditional>
      <Conditional.If condition={!!sent}>
        <div role="status" className="rise-in desktop:text-start text-center">
          <p className="type-title">{t('contact.sent', { name: sent?.name })}</p>
          <p className="type-body mt-4">{t('contact.sentText', { email: sent?.email })}</p>
          <button type="button" onClick={handleAnother} className={siteButton({ className: 'max-desktop:mx-auto mt-8' })}>
            {t('contact.another')}
          </button>
        </div>
      </Conditional.If>
      <Conditional.Else>
        <form noValidate onSubmit={(event) => void handleSubmit(handleSend)(event)} className="flex w-full flex-col gap-6.25">
          <Field
            label={t('contact.name')}
            autoComplete="name"
            error={errors.name?.message}
            {...register('name', { validate: filled(100) })}
          />
          <Field
            label={t('contact.email')}
            type="email"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email', { validate: { filled: filled(254), valid: emailRules(t('contact.badEmail')).validate } })}
          />
          <Field
            label={t('contact.phone')}
            type="tel"
            autoComplete="tel"
            error={errors.phone?.message}
            {...register('phone', { validate: isPhone })}
          />
          <Field label={t('contact.body')} isLong error={errors.body?.message} {...register('body', { validate: filled(2000) })} />
          <Conditional.If condition={send.isError}>
            <p role="alert" className="type-body font-bold">
              {t(isBusy ? 'contact.busy' : 'contact.failed')}
            </p>
          </Conditional.If>
          <button type="submit" disabled={send.isPending} className={siteButton({ className: 'tablet:ms-auto max-tablet:mx-auto' })}>
            {t('contact.submit')}
          </button>
        </form>
      </Conditional.Else>
    </Conditional>
  );
};
