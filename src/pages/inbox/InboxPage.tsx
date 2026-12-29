import { Spinner } from '@components/ui';
import { Conditional } from '@components/utils';

import { KitLink } from '@contexts';
import { useSetReadMutation } from '@hooks/mutations';
import { useIsStaffQuery, useMessagesQuery } from '@hooks/queries';
import { useAppTranslation, useAuth, useDate, useToast } from '@hooks/shared';

import { cn } from '@utils';
import { FULL_ROUTES_PATH } from '@routes';

const QUIET = 'type-strong focus-ring text-ink hover:text-peach rounded-xs transition-colors cursor-pointer underline underline-offset-4';

/** What people wrote to the studio. Visitors try it on made-up messages. */
function InboxPage() {
  const { t } = useAppTranslation('site');
  const { isAuthed, signOut } = useAuth();
  const { toDate } = useDate();
  const { toast } = useToast();
  const { data: isStaff = false } = useIsStaffQuery(isAuthed);
  const mode = isStaff ? 'live' : 'demo';
  const { data: messages, isPending } = useMessagesQuery(mode);
  const setRead = useSetReadMutation(mode);
  const fresh = messages?.filter(({ isRead }) => !isRead).length ?? 0;

  const handleSignOut = () => signOut();
  const handleRead = (id: string, isRead: boolean) =>
    setRead.mutate({ id, isRead }, { onError: () => toast({ title: t('inbox.failed'), tone: 'danger' }) });

  return (
    <div className="column pb-30">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <h1 className="type-title text-ink">{t('inbox.title')}</h1>
        <p className="type-body text-fg-muted">{t('inbox.new', { count: fresh })}</p>
      </div>
      <Conditional.If condition={mode === 'demo'}>
        <p className="type-body bg-blush rounded-panel text-fg-muted mt-8 flex flex-wrap items-baseline justify-between gap-4 px-8 py-6">
          {t('inbox.demo')}
          <Conditional>
            <Conditional.If condition={isAuthed}>
              <button type="button" onClick={handleSignOut} className={QUIET}>
                {t('inbox.signOut')}
              </button>
            </Conditional.If>
            <Conditional.Else>
              <KitLink href={`${FULL_ROUTES_PATH.AUTH.LOGIN}?next=${FULL_ROUTES_PATH.SITE.INBOX}`} className={QUIET}>
                {t('inbox.signIn')}
              </KitLink>
            </Conditional.Else>
          </Conditional>
        </p>
      </Conditional.If>
      <Conditional.If condition={isPending}>
        <Spinner size="lg" className="mx-auto my-24" />
      </Conditional.If>
      <Conditional.If condition={messages?.length === 0}>
        <p className="type-body text-fg-muted my-24">{t('inbox.none')}</p>
      </Conditional.If>
      <ul className="mt-8">
        {messages?.map(({ id, name, email, phone, body, createdAt, isRead }) => (
          <li key={id} className={cn('border-border border-b py-8', !isRead && 'border-s-peach border-s-2 ps-8')}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 className="type-name text-ink">
                <bdi>{name}</bdi>
              </h2>
              <time dateTime={createdAt} className="type-body text-fg-muted">
                {toDate(createdAt)}
              </time>
            </div>
            <p className="type-body text-fg-muted mt-3 max-w-2xl break-words whitespace-pre-line">
              <bdi>{body}</bdi>
            </p>
            <div className="mt-4 flex flex-wrap gap-6">
              <a href={`mailto:${email}`} className={QUIET}>
                {t('inbox.reply')}
              </a>
              <Conditional.If condition={!!phone}>
                <a href={`tel:${phone}`} dir="ltr" className={QUIET}>
                  {phone}
                </a>
              </Conditional.If>
              <button type="button" onClick={() => handleRead(id, !isRead)} className={QUIET}>
                {t(isRead ? 'inbox.unread' : 'inbox.read')}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default InboxPage;
