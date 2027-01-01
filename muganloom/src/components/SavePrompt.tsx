import { useState } from 'react';
import { useShop } from '../state/shop.tsx';
import { AuthForm, type AuthMode } from './AuthForm.tsx';
import { Modal } from './Modal.tsx';
import { picture } from './ProductCard.tsx';

export function SavePrompt() {
  const { prompt, closePrompt } = useShop();
  const [mode, setMode] = useState<AuthMode>('login');
  return (
    <Modal open={prompt !== null} onClose={closePrompt} title={mode === 'login' ? 'Sign in to save this' : 'Create an account to save this'} className="centre">
      {prompt && (
        <div className="waiting">
          <img src={picture(prompt)} alt="" width="64" height="82" />
          <p><strong>{prompt.name}</strong><br /><span className="soft">We’ll save it as soon as you’re in.</span></p>
        </div>
      )}
      <AuthForm mode={mode} onMode={setMode} />
    </Modal>
  );
}
