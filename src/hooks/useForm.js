import { useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

// Shared logic for the public forms: values, validation, saving and messages.
export function useForm({ table, initialValues, validate, duplicateMessage }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const [trap, setTrap] = useState(''); // hidden field that only spam bots fill in

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const fail = (text) => { setStatus('error'); setMessage(text); };

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'loading') return;
    const form = event.currentTarget;
    const clean = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()]));
    const found = validate(clean);
    setErrors(found);
    setStatus('idle');
    if (Object.keys(found).length) {
      form.elements[Object.keys(found)[0]]?.focus();
      return;
    }
    if (!isSupabaseConfigured) return fail('This form is not connected to a database yet, so your details were NOT saved.');
    if (trap) return fail('Your submission could not be accepted.');

    setStatus('loading');
    try {
      // No .select() here: visitors are allowed to insert but never to read.
      const { error } = await supabase.from(table).insert(clean);
      if (error?.code === '23505' && duplicateMessage) return fail(duplicateMessage);
      if (error) throw error;
      setStatus('success');
      setSubmitted(clean);
      setValues(initialValues);
    } catch (error) {
      console.error(error);
      fail('Sorry, we could not save your details. Please check your connection and try again.');
    }
  }

  return { values, errors, status, message, submitted, trap, setTrap, handleChange, handleSubmit, reset: () => { setStatus('idle'); setSubmitted(null); } };
}
