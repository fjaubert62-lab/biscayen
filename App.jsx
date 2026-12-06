import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = url && key ? createClient(url, key) : null;

export default function App() {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [tab, setTab] = useState('adherents');
  const [adherents, setAdherents] = useState([]);
  const [concours, setConcours] = useState([]);
  const [form, setForm] = useState({nom:'', prenom:'', sexe:'Homme', niveau:'1'});
  const [eventForm, setEventForm] = useState({nom:'', discipline:'Doublette', date_concours:''});

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({data}) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => { if (session) loadData(); }, [session]);

  async function loadData() {
    const [a,c] = await Promise.all([
      supabase.from('adherents').select('*').order('nom'),
      supabase.from('concours').select('*').order('date_concours', {ascending:false})
    ]);
    if (a.error) setMessage(a.error.message); else setAdherents(a.data || []);
    if (c.error) setMessage(c.error.message); else setConcours(c.data || []);
  }
  async function login(e) {
    e.preventDefault(); setMessage('Connexion…');
    const {error} = await supabase.auth.signInWithPassword({email, password});
    setMessage(error ? error.message : '');
  }
  async function logout() { await supabase.auth.signOut(); setSession(null); }
  async function addAdherent(e) {
    e.preventDefault(); setMessage('');
    const {error} = await supabase.from('adherents').insert({
      nom: form.nom.trim(), prenom: form.prenom.trim(), sexe: form.sexe,
      niveau: Number(form.niveau), actif: true, participe_tirage: true
    });
    if (error) setMessage(error.message);
    else { setForm({nom:'',prenom:'',sexe:'Homme',niveau:'1'}); loadData(); }
  }
  async function toggle(id, field, value) {
    const {error} = await supabase.from('adherents').update({[field]:!value}).eq('id',id);
    if (error) setMessage(error.message); else loadData();
  }
  async function addConcours(e) {
    e.preventDefault(); setMessage('');
    const {error} = await supabase.from('concours').insert({
      nom:eventForm.nom.trim(), discipline:eventForm.discipline,
      date_concours:eventForm.date_concours || null,
      saison:new Date().getFullYear(), publie:false
    });
    if (error) setMessage(error.message);
    else { setEventForm({nom:'',discipline:'Doublette',date_concours:''}); loadData(); }
  }

  if (!supabase) return <main className="shell"><h1>Le Biscayen</h1><p>La configuration Supabase manque. Copiez <code>.env.example</code> vers <code>.env</code>, puis renseignez l’URL et la clé Publishable de votre projet.</p></main>;
  if (!session) return <main className="login shell"><div className="brand">LE BISCAYEN</div><h1>Espace administrateur</h1><p>Gestion du club de pétanque</p><form onSubmit={login}>
    <label>Adresse e-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>
    <label>Mot de passe<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>
    <button>Se connecter</button></form>{message && <p className="notice">{message}</p>}</main>;

  return <main className="shell">
    <header><div><div className="brand">LE BISCAYEN</div><p>Gestion du club de pétanque</p></div><button className="secondary" onClick={logout}>Déconnexion</button></header>
    <nav><button className={tab==='adherents'?'active':''} onClick={()=>setTab('adherents')}>Adhérents</button><button className={tab==='concours'?'active':''} onClick={()=>setTab('concours')}>Concours</button><button className={tab==='tirages'?'active':''} onClick={()=>setTab('tirages')}>Tirages</button><button className={tab==='classements'?'active':''} onClick={()=>setTab('classements')}>Classements</button></nav>
    {message && <p className="notice">{message}</p>}
    {tab==='adherents' && <section><h2>Adhérents ({adherents.length})</h2><form className="gridform" onSubmit={addAdherent}>
      <label>Nom<input value={form.nom} onChange={e=>setForm({...form,nom:e.target.value})} required /></label>
      <label>Prénom<input value={form.prenom} onChange={e=>setForm({...form,prenom:e.target.value})} required /></label>
      <label>Catégorie<select value={form.sexe} onChange={e=>setForm({...form,sexe:e.target.value})}><option>Homme</option><option>Femme</option><option>Enfant</option></select></label>
      <label>Niveau<select value={form.niveau} onChange={e=>setForm({...form,niveau:e.target.value})}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></label>
      <button>Ajouter l’adhérent</button></form>
      <div className="tablewrap"><table><thead><tr><th>Nom</th><th>Prénom</th><th>Catégorie</th><th>Niveau</th><th>Actif</th><th>Participe au tirage</th></tr></thead><tbody>{adherents.map(a=><tr key={a.id}><td>{a.nom}</td><td>{a.prenom}</td><td>{a.sexe}</td><td>{a.niveau}</td><td><input type="checkbox" checked={!!a.actif} onChange={()=>toggle(a.id,'actif',a.actif)}/></td><td><input type="checkbox" checked={!!a.participe_tirage} onChange={()=>toggle(a.id,'participe_tirage',a.participe_tirage)}/></td></tr>)}</tbody></table></div>
    </section>}
    {tab==='concours' && <section><h2>Concours</h2><form className="gridform" onSubmit={addConcours}>
      <label>Nom du concours<input value={eventForm.nom} onChange={e=>setEventForm({...eventForm,nom:e.target.value})} required /></label>
      <label>Discipline<select value={eventForm.discipline} onChange={e=>setEventForm({...eventForm,discipline:e.target.value})}><option> Tete-a-tete</option><option>Doublette</option><option>Triplette</option></select></label>
      <label>Date<input type="date" value={eventForm.date_concours} onChange={e=>setEventForm({...eventForm,date_concours:e.target.value})}/></label>
      <button>Créer le concours</button></form><ul className="events">{concours.map(c=><li key={c.id}><strong>{c.nom}</strong> — {c.discipline} — {c.date_concours || 'Date à définir'}</li>)}</ul></section>}
    {tab==='tirages' && <section><h2>Tirages</h2><p>Le module de tirage équilibré n’est pas encore développé dans cette version de démarrage.</p></section>}
    {tab==='classements' && <section><h2>Classements</h2><p>La saisie des parties et le calcul des classements seront ajoutés dans une prochaine version.</p></section>}
    <footer>Version de démarrage — données enregistrées dans votre projet Supabase.</footer>
  </main>;
}