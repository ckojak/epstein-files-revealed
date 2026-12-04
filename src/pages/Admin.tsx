import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { eventApi } from '@/lib/event-api';
import { ADMIN_EMAIL } from '@/config/site';
import { SPONSORS } from '@/config/sponsors';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Loader2, LogOut, Mail, Pencil, Plus, Save } from 'lucide-react';

type Table = 'ad_requests' | 'speaker_applications' | 'sponsors';

type Item = {
  id: string;
  status: string;
  nome?: string;
  empresa?: string;
  tema?: string;
  bio?: string;
  instagram?: string;
  email?: string;
  whatsapp?: string;
  responsavel?: string;
  plano?: string;
  payment_status?: string;
  media?: string;
  media_seconds?: number;
  destination_url?: string;
  starts_at?: string | null;
  ends_at?: string | null;
  duracao?: string;
  url?: string;
  logo?: string;
  official?: boolean;
};

const labels: Record<Table, string> = {
  ad_requests: 'Anúncios',
  speaker_applications: 'Palestrantes',
  sponsors: 'Patrocinadores',
};

export default function Admin() {
  const [state, setState] = useState<'checking' | 'login' | 'allowed' | 'denied'>(
    'checking',
  );
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [table, setTable] = useState<Table>('ad_requests');
  const [items, setItems] = useState<Item[]>([]);
  const [edit, setEdit] = useState<Item | null>(null);
  const [videoChecked, setVideoChecked] = useState(false);

  useEffect(() => {
    let active = true;
    async function check() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          if (active) setState('login');
          return;
        }
        await eventApi('admin-check');
        if (active) setState('allowed');
      } catch {
        if (active) setState('denied');
      }
    }
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      setTimeout(check, 0);
    });
    check();
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function load() {
    setBusy(true);
    try {
      const data = await eventApi<{ items: Item[] }>('admin-list', { table });
      if (table === 'sponsors') {
        const extras = SPONSORS.filter(
          (s) =>
            !data.items.some(
              (i) => i.instagram?.toLowerCase() === s.instagram.toLowerCase(),
            ),
        ).map((s) => ({ ...s, id: '', status: 'aprovado' }));
        setItems([...data.items, ...extras]);
      } else {
        setItems(data.items);
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Falha ao carregar.');
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (state === 'allowed') load();
  }, [state, table]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setMessage('Este e-mail não está autorizado.');
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: 'https://www.tvoculta.online/admin' },
    });
    setMessage(
      error
        ? 'Não foi possível enviar o link. Tente novamente.'
        : 'Confira seu e-mail e abra o link para entrar.',
    );
    setBusy(false);
  }

  async function save() {
    if (!edit) return;
    setBusy(true);
    setMessage('');
    try {
      let patch: Record<string, unknown>;
      if (table === 'sponsors') {
        patch = {
          nome: edit.nome,
          instagram: edit.instagram,
          url: edit.url,
          logo: edit.logo ?? '',
          official: edit.official ?? false,
          status: edit.status,
        };
      } else if (table === 'speaker_applications') {
        patch = {
          nome: edit.nome,
          tema: edit.tema,
          bio: edit.bio,
          instagram: edit.instagram,
          duracao: edit.duracao ?? '',
          status: edit.status,
        };
      } else {
        patch = {
          empresa: edit.empresa,
          destination_url: edit.destination_url,
          status: edit.status,
          starts_at: edit.starts_at ? new Date(edit.starts_at).toISOString() : null,
          ends_at: edit.ends_at ? new Date(edit.ends_at).toISOString() : null,
        };
      }
      await eventApi('admin-save', {
        table,
        id: edit.id || undefined,
        patch,
        video_checked: videoChecked,
      });
      setEdit(null);
      await load();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Falha ao salvar.');
    } finally {
      setBusy(false);
    }
  }

  const field = (key: keyof Item, label: string, type = 'text', max = 200) => (
    <div>
      <label htmlFor={`admin-${key}`} className="mb-2 block text-sm">
        {label}
      </label>
      <Input
        id={`admin-${key}`}
        type={type}
        maxLength={max}
        value={
          type === 'datetime-local' && edit?.[key]
            ? new Date(String(edit[key])).toISOString().slice(0, 16)
            : String(edit?.[key] ?? '')
        }
        onChange={(e) => {
          if (edit) setEdit({ ...edit, [key]: e.target.value });
        }}
      />
    </div>
  );

  return (
    <div className="event-theme min-h-screen bg-background px-5 py-8 text-foreground">
      <main className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="event-heading text-3xl">Administração</h1>
          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link to="/">Ver site</Link>
            </Button>
            {(state === 'allowed' || state === 'denied') && (
              <Button variant="outline" onClick={() => supabase.auth.signOut()}>
                <LogOut />
                Sair
              </Button>
            )}
          </div>
        </div>

        {state === 'checking' ? (
          <Loader2 className="animate-spin" />
        ) : state === 'login' ? (
          <form className="mx-auto max-w-md space-y-5 py-12" onSubmit={login}>
            <h2 className="text-xl font-semibold">Entrar por e-mail</h2>
            <label htmlFor="admin-email" className="block text-sm">
              E-mail autorizado
            </label>
            <Input
              id="admin-email"
              type="email"
              required
              maxLength={255}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button type="submit" disabled={busy} className="w-full">
              <Mail />
              {busy ? 'Enviando…' : 'Receber link de acesso'}
            </Button>
          </form>
        ) : state === 'denied' ? (
          <p role="alert" className="py-12 text-destructive">
            Acesso restrito ao administrador com e-mail verificado.
          </p>
        ) : (
          <>
            <Tabs value={table} onValueChange={(v) => setTable(v as Table)}>
              <TabsList className="mb-6 grid h-auto w-full grid-cols-3">
                <TabsTrigger value="ad_requests" className="whitespace-normal">
                  Anúncios
                </TabsTrigger>
                <TabsTrigger value="speaker_applications" className="whitespace-normal">
                  Palestrantes
                </TabsTrigger>
                <TabsTrigger value="sponsors" className="whitespace-normal">
                  Patrocinadores
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {table === 'sponsors' && (
              <div className="mb-6 flex flex-wrap gap-3">
                <Button
                  onClick={() => {
                    setEdit({
                      id: '',
                      status: 'aprovado',
                      nome: '',
                      instagram: '',
                      url: '',
                      logo: '',
                      official: false,
                    });
                    setVideoChecked(false);
                  }}
                >
                  <Plus />
                  Novo patrocinador
                </Button>
                {!items.length && (
                  <p className="text-sm leading-6 text-muted-foreground">
                    As páginas configuradas no site continuam visíveis. Adicione um
                    registro para administrar cada uma.
                  </p>
                )}
                {!items.length &&
                  SPONSORS.map((s) => (
                    <Button
                      key={s.instagram}
                      variant="outline"
                      onClick={() => setEdit({ ...s, id: '', status: 'aprovado' })}
                    >
                      Cadastrar @{s.instagram}
                    </Button>
                  ))}
              </div>
            )}

            {busy && !edit ? (
              <Loader2 className="animate-spin" />
            ) : !items.length && table !== 'sponsors' ? (
              <p className="py-8 text-muted-foreground">Nenhuma solicitação recebida.</p>
            ) : (
              <div className="divide-y divide-border">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="grid gap-5 py-6 md:grid-cols-[180px_1fr_auto]"
                  >
                    {item.media ? (
                      item.plano === 'premium' ? (
                        <video
                          src={item.media}
                          controls
                          playsInline
                          className="aspect-video w-full rounded-lg bg-secondary"
                        />
                      ) : (
                        <img
                          src={item.media}
                          alt={item.nome ?? item.empresa ?? 'Arquivo enviado'}
                          className="aspect-video w-full rounded-lg object-contain"
                        />
                      )
                    ) : item.logo ? (
                      <img
                        src={item.logo}
                        alt={item.nome}
                        className="h-20 w-32 object-contain"
                      />
                    ) : (
                      <div />
                    )}
                    <div className="min-w-0 space-y-2">
                      <h2 className="break-words text-xl font-semibold">
                        {item.nome ?? item.empresa}
                      </h2>
                      <p className="text-sm text-primary">
                        {item.status}
                        {item.payment_status && ` · Pagamento: ${item.payment_status}`}
                      </p>
                      <p className="break-all text-sm text-muted-foreground">
                        {item.email} {item.whatsapp}{' '}
                        {item.instagram && `@${item.instagram.replace(/^@/, '')}`}
                      </p>
                      {item.tema && <p className="text-sm">{item.tema}</p>}
                      {item.media_seconds && (
                        <p className="text-sm">
                          Vídeo: {item.media_seconds.toFixed(1)} segundos
                        </p>
                      )}
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setEdit(item);
                        setVideoChecked(false);
                        setMessage('');
                      }}
                    >
                      <Pencil />
                      Editar / analisar
                    </Button>
                  </article>
                ))}
              </div>
            )}

            <Dialog
              open={Boolean(edit)}
              onOpenChange={(v) => {
                if (!v) setEdit(null);
              }}
            >
              <DialogContent className="event-theme max-h-[90dvh] overflow-y-auto bg-background text-foreground">
                <DialogHeader>
                  <DialogTitle>Editar {labels[table]}</DialogTitle>
                </DialogHeader>
                {edit && (
                  <div className="space-y-4">
                    {table === 'ad_requests' ? (
                      <>
                        {field('empresa', 'Empresa')}
                        {field('destination_url', 'Link de destino', 'url', 2048)}
                        {field('starts_at', 'Início da exibição', 'datetime-local')}
                        {field('ends_at', 'Fim da exibição', 'datetime-local')}
                        <p className="text-xs text-muted-foreground">
                          Aprovação exige pagamento confirmado. O intervalo deve respeitar
                          o prazo contratado.
                        </p>
                        {edit.plano === 'premium' && (
                          <>
                            <video
                              src={edit.media}
                              controls
                              playsInline
                              className="aspect-video w-full bg-secondary"
                            />
                            <label className="flex gap-3 text-sm">
                              <Checkbox
                                checked={videoChecked}
                                onCheckedChange={(v) => setVideoChecked(v === true)}
                              />
                              Conferi o conteúdo e o vídeo tem até 30 segundos.
                            </label>
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        {field('nome', 'Nome', 'text', 120)}
                        {table === 'speaker_applications' ? (
                          <>
                            {field('tema', 'Tema', 'text', 200)}
                            <label className="block text-sm">
                              Mini bio
                              <Textarea
                                maxLength={300}
                                value={edit.bio ?? ''}
                                onChange={(e) =>
                                  setEdit({ ...edit, bio: e.target.value })
                                }
                              />
                            </label>
                            {field('duracao', 'Duração (opcional)', 'text', 30)}
                          </>
                        ) : (
                          <>
                            {field('url', 'URL', 'url', 2048)}
                            {field('logo', 'Logo HTTPS (opcional)', 'url', 2048)}
                            <label className="flex gap-3 text-sm">
                              <Checkbox
                                checked={edit.official ?? false}
                                onCheckedChange={(v) =>
                                  setEdit({ ...edit, official: v === true })
                                }
                              />
                              Página oficial
                            </label>
                          </>
                        )}
                        {field('instagram', 'Instagram', 'text', 31)}
                      </>
                    )}

                    <label className="block text-sm">Status</label>
                    <Select
                      value={edit.status}
                      onValueChange={(v) => setEdit({ ...edit, status: v })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pendente">Pendente</SelectItem>
                        <SelectItem value="aprovado">Aprovado</SelectItem>
                        <SelectItem value="recusado">Recusado</SelectItem>
                      </SelectContent>
                    </Select>

                    {message && (
                      <p role="alert" className="text-sm text-destructive">
                        {message}
                      </p>
                    )}
                    <Button className="w-full" disabled={busy} onClick={save}>
                      <Save />
                      {busy ? 'Salvando…' : 'Salvar decisão'}
                    </Button>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </>
        )}

        {message && !edit && (
          <p role="status" className="mt-5 text-sm text-primary">
            {message}
          </p>
        )}
      </main>
    </div>
  );
}
