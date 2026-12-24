import { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { useLang } from '@/contexts/LanguageContext';

interface ListNameModalProps {
  open: boolean;
  title: string;
  initial?: string;
  onClose: () => void;
  onSubmit: (name: string) => string | null;
}

/** Shared dialog for creating and renaming custom lists. `onSubmit` returns an error message or null. */
export function ListNameModal({ open, title, initial = '', onClose, onSubmit }: ListNameModalProps) {
  const { t } = useLang();
  const [name, setName] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const submit = () => {
    const err = onSubmit(name);
    if (err) setError(err);
    else onClose();
  };
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={submit}>{t('common.save')}</Button>
        </>
      }
    >
      <form onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <TextField
          label={t('lib.listName')}
          value={name}
          placeholder={t('lib.listNamePh')}
          onChange={(e) => { setName(e.target.value); setError(null); }}
          error={error ?? undefined}
          maxLength={40}
          autoFocus
        />
      </form>
    </Modal>
  );
}
