/**
 * @name Lurk
 * @author vtzr
 * @authorLink https://github.com/vtzr
 * @version 2.20.0
 * @description See who typed to you and gave up, catch ghost pings and deleted messages, and keep an eye on your VIPs.
 * @website https://github.com/vtzr/lurk-bd
 * @source https://github.com/vtzr/lurk-bd/blob/main/Lurk.plugin.js
 * @updateUrl https://raw.githubusercontent.com/vtzr/lurk-bd/main/Lurk.plugin.js
 */
"use strict";

const PLUGIN = "Lurk";
const LEGACY = "DMTypingTracker";
const VERSION = "2.20.0";
const REPO = "vtzr/lurk-bd";
const RELEASE_CHANNEL = (() => {
  try {
    const ch = window.GLOBAL_ENV?.RELEASE_CHANNEL || (() => { try { return window.DiscordNative?.app?.getReleaseChannel?.(); } catch { return null; } })() || "stable";
    return String(ch).toLowerCase();
  } catch { return "stable"; }
})();
const SUFFIX = RELEASE_CHANNEL === "stable" ? "" : `_${RELEASE_CHANNEL}`;
const DATA_FILES = ["Lurk", "LurkState", "LurkRoutine", "LurkRequests", "LurkVIP", "LurkVIPStatus", "LurkVIPMessages", "LurkVIPCalls", "LurkVIPActivity", "LurkMentions", "LurkSound", "LurkBackup", "LurkCalls"];
function copyFile(from, to) {
  const fs = require("fs");
  fs.writeFileSync(to, fs.readFileSync(from, "utf8"));
}
function copyFolder(from, to) {
  const fs = require("fs"), path = require("path");
  if (!fs.existsSync(to)) fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from)) {
    const a = path.join(from, name), b = path.join(to, name);
    if (fs.statSync(a).isDirectory()) copyFolder(a, b); else copyFile(a, b);
  }
}
function seedChannelData() {
  if (!SUFFIX) return;
  try {
    const fs = require("fs");
    const path = require("path");
    const dir = BdApi.Plugins.folder;
    if (fs.existsSync(path.join(dir, `Lurk${SUFFIX}.config.json`))) return;
    for (const f of DATA_FILES) {
      try {
        const from = path.join(dir, `${f}.config.json`);
        const to = path.join(dir, `${f}${SUFFIX}.config.json`);
        if (fs.existsSync(from) && !fs.existsSync(to)) copyFile(from, to);
      } catch {}
    }
    try {
      const from = path.join(dir, "LurkArchives");
      const to = path.join(dir, `LurkArchives${SUFFIX}`);
      if (fs.existsSync(from) && !fs.existsSync(to)) copyFolder(from, to);
    } catch {}
  } catch {}
}
seedChannelData();
const UPDATE_URL = `https://raw.githubusercontent.com/${REPO}/main/Lurk.plugin.js`;
const RELEASE_URL = `https://github.com/${REPO}/releases/download`;
const UPDATE_KEYS = [
  "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEgzsb/BybDBFlRtuf+h7CzzL2fCwv6UB/ZWrwCW6QOEYCrfs0i98nGKu5RfmqflmrCQxzxPFLtSfgsgDnFxCV7g==",
  "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAErGKKuLINLNb8jUacny/XD7TtIn+CBLv99OVs9JjRIlyRNM/lqUFAxPUKmJlDCraTwx25BzyL8KtdyT7p8OUh1g==",
];

const CHANGELOG = [
  { version: "2.20.0", items: [
    ["new", "routine", "Tempo online por dia", "Quanto o VIP ficou online ontem ou em qualquer dia.", "Na Rotina, por semana ou mês, com os dias de recorde. Clicar em \"online hoje\" no perfil leva direto.", "Online time by day", "How long a VIP was online yesterday or on any day.", "In Routine, by week or month, with the record days. Clicking \"online today\" on the profile takes you there."],
    ["new", "globe", "Dispositivo", "Veja se a pessoa está no PC ou no celular.", "No topo da conversa e no botão direito. Vale pra qualquer pessoa que tenha status visível. Ajustes › Dispositivo.", "Device", "See if someone is on desktop or mobile.", "At the top of the chat and on right-click. Works for anyone with a visible status. Settings › Device."],
    ["new", "clock", "Lurk fechado", "Os horários em que o Lurk estava fechado aparecem no Status.", "Esse tempo não conta mais como online de ninguém.", "Lurk closed", "Times when Lurk was closed show up in Status.", "That time no longer counts as anyone being online."],
    ["new", "group", "Outras contas", "Junta o status visto nas suas outras contas.", "Desligado por padrão. Ajustes › Lista VIP.", "Other accounts", "Merges the status seen on your other accounts.", "Off by default. Settings › VIP list."],
    ["improved", "headset", "Entrada na call", "Mostra a hora certa mesmo se o Discord abriu depois.", "Antes aparecia só \"já estava\".", "Joining a call", "Shows the right time even if Discord opened later.", "It used to just say \"already there\"."],
    ["improved", "storage", "Mais leve", "Grava bem menos no disco.", "Os dados que mudam toda hora saíram do arquivo principal e vão em blocos.", "Lighter", "Writes far less to disk.", "Data that changes all the time left the main file and is saved in batches."],
    ["improved", "archive", "Backup completo", "Agora inclui notas, datas, atividades e perfil.", "Antes ficavam de fora.", "Full backup", "Now includes notes, dates, activities and profile.", "They used to be left out."],
    ["improved", "status", "Tempo e bolinhas", "Durações com segundos e status igual ao do Discord.", "A aba Calls fica verde quando um VIP está em call.", "Time and dots", "Durations with seconds and Discord's own status dots.", "The Calls tab turns green when a VIP is in a call."],
    ["fixed", "phone", "Alguém te ligando", "O ícone verde agora aparece, alinhado com os servidores.", "Clicar só abre a conversa, nunca entra na call.", "Incoming call", "The green icon now shows up, lined up with your servers.", "Clicking only opens the chat, it never joins the call."],
    ["fixed", "eye", "Visto invisível", "Só aparece quando dá pra ter certeza.", "Quem não é seu amigo e não tem status visível era marcado por engano. Mensagem apagada por moderador também não conta mais.", "Seen invisible", "Only shows when it can be certain.", "People who aren't your friends and have no visible status were flagged by mistake. Messages deleted by a moderator no longer count either."],
    ["fixed", "person", "Troca de conta", "Cada conta fica com os próprios dados.", "Trocar de conta sem fechar o Discord misturava alertas e contadores.", "Switching accounts", "Each account keeps its own data.", "Switching without closing Discord mixed up alerts and counters."],
    ["fixed", "bell", "Aviso de online", "Queda rápida de conexão não gera aviso.", "Nem a sua, nem a da pessoa.", "Online alert", "A quick connection drop no longer alerts.", "Neither yours nor theirs."],
  ] },
  { version: "2.19.0", items: [
    ["new", "sparkle", "Atividades dos VIPs", "Jogos, músicas e o que aparece em Atividade no perfil.", "Liga por pessoa no perfil do VIP. O Lurk registra ao vivo e confere a atividade recente do perfil, marcando o que a pessoa removeu ou o que o Discord não mostrou.", "VIP activities", "Games, music and anything under Activity on the profile.", "Turn it on per person on the VIP page. Lurk logs it live and checks the profile's recent activity, flagging what was removed or never shown."],
    ["new", "gallery", "Prévias de transmissão", "A prévia de quem transmite, no card e na galeria.", "Miniatura no card da call, prévia grande ao passar o mouse e histórico separado por transmissão. Só funciona onde o Discord libera a prévia pra sua conta.", "Stream previews", "The preview of who's streaming, on the card and in the gallery.", "Thumbnail on the call card, large preview on hover and history split per stream. Only works where Discord offers previews to your account."],
    ["new", "gallery", "Copiar imagem", "Botão direito em qualquer imagem do Lurk.", "A imagem vai pra área de transferência em tamanho original e cola em qualquer lugar.", "Copy image", "Right-click any image in Lurk.", "The image goes to your clipboard at full size and pastes anywhere."],
    ["new", "phone", "Ligações", "Quem te liga aparece no canto, piscando em verde.", "A foto fica no lugar de quem está digitando, com o ícone de telefone. Clicar abre o chat, sem entrar na ligação, e some quando para de tocar.", "Calls", "Whoever calls you shows up in the corner, flashing green.", "The photo sits where typing avatars go, with a phone icon. Clicking opens the chat without joining, and it goes away when the ringing stops."],
    ["new", "bell", "Alertas recentes", "Cada som e aviso do Lurk, com o motivo.", "Nova tela no Início com horário, pessoa, motivo e como avisou. Mostra também quando o alerta foi silenciado.", "Recent alerts", "Every sound and alert from Lurk, with the reason.", "New screen on Home with time, person, reason and how it alerted. Also shows when an alert was muted."],
    ["new", "bolt", "Digitação relâmpago", "Avisa quando alguém deixa escapar que está digitando.", "Quando a pessoa aparece digitando por um instante e só manda bem depois, é sinal de que esconde a digitação. Quem digita e manda na hora não conta. Ajuste em Configurações › Avisos.", "Flash typing", "Alerts when someone lets slip that they're typing.", "When someone shows typing for a moment and only sends much later, they're likely hiding it. Quick normal sends don't count. Set it in Settings › Alerts."],
    ["improved", "status", "Status dos VIPs", "Entrada e saída num bloco só, com as trocas de plataforma.", "Cada vez que o VIP fica online vira um bloco com início, fim, tempo total e o horário de cada troca de aparelho. Tocar abre o passo a passo.", "VIP status", "Online and offline in one block, with platform switches.", "Each time a VIP comes online is one block with start, end, total time and when each device switch happened. Tap it for the step-by-step."],
    ["improved", "headset", "Cards de call", "Servidor, call, ações e pessoas, cada um no seu lugar.", "Servidor e call ganharam uma linha cada. Etiquetas mostram mudo, tela e câmera, e do lado ficam quantas pessoas estão ou estiveram junto.", "Call cards", "Server, channel, actions and people, each in its place.", "Server and channel get a line each. Tags show mute, screen and camera, and the side shows how many people are or were there."],
    ["improved", "group", "Quem está na call", "Presentes em cima, quem saiu embaixo.", "Quem continua na call fica no topo, por ordem de chegada. Quem saiu vai pra \"Saíram da call\".", "Who's in the call", "Present on top, those who left below.", "People still in the call stay on top, by arrival. Those who left go under \"Left the call\"."],
    ["improved", "userPlus", "Solicitações", "Bolinha verde pra pedido, vermelha pra exclusão.", "A cor segue a última novidade que você não viu. O número continua contando tudo.", "Requests", "Green dot for a request, red for a removal.", "The color follows the latest unseen update. The count still includes everything."],
    ["improved", "star", "Feed VIP", "Novo nome do Histórico VIP.", "Mesmo conteúdo, agora com a aba Atividade.", "VIP feed", "New name for VIP history.", "Same content, now with an Activity tab."],
    ["improved", "sparkle", "Novidades", "Textos curtos, com detalhes ao tocar.", "A tela de novidades abre dentro do Lurk, separada por tipo.", "What's new", "Short entries, with details on tap.", "The what's new screen opens inside Lurk, grouped by type."],
    ["improved", "gallery", "Tela cheia", "Botão de fechar e clique pra ampliar.", "Clicar na imagem entra em tela cheia, e o X ou o fundo fecham.", "Full screen", "Close button and click to enlarge.", "Clicking the image goes full screen, and the X or the background closes it."],
    ["improved", "keyboard", "Digitando", "Barrinha roxo-azulada, diferente da de não lida.", "A barrinha ao lado da foto de quem digita não se confunde mais com a branca de mensagem não lida.", "Typing", "Blurple bar, unlike the unread one.", "The bar next to typing avatars no longer looks like the white unread bar."],
    ["fixed", "clock", "Tempo em call", "Não zera mais ao reiniciar o Discord.", "O Lurk guarda a entrada na call e continua contando se o VIP ainda estiver lá. Se saiu com o Discord fechado, fecha no último horário visto.", "Call time", "No longer resets when Discord restarts.", "Lurk saves when the call started and keeps counting if the VIP is still there. If they left while Discord was closed, it ends at the last time seen."],
    ["fixed", "sidebar", "Janela centralizada", "O conteúdo não fica mais puxado pra direita.", "O Lurk iguala as margens da janela ao abrir.", "Centered window", "Content no longer leans right.", "Lurk evens out the window margins when it opens."],
    ["fixed", "person", "Perfil dos VIPs", "Sem trocas falsas de nome e foto depois do Ctrl+R.", "Agora o Lurk confirma o perfil atual antes de registrar uma mudança. As falsas que já existiam foram apagadas.", "VIP profile", "No more fake name or photo changes after Ctrl+R.", "Lurk now confirms the current profile before logging a change. Existing fake entries were removed."],
  ] },
  { version: "2.18.3", items: [
    ["fixed", "keyboard", "Digitou e apagou", "Voltou a pegar conversas fechadas.", "Quem digita numa conversa que não está na sua lista de DMs voltou a ser registrado. A foto no canto também não some mais por erro.", "Typed and deleted", "Works again in closed conversations.", "Typing in a conversation not on your DM list is logged again. The corner photo no longer disappears on errors."],
  ] },
  { version: "2.18.2", items: [
    ["fixed", "status", "Troca de plataforma", "Fica no mesmo registro do status.", "A troca não vira mais um item separado, e as antigas foram juntadas. Trocas feitas com o Discord fechado são percebidas ao abrir.", "Platform switch", "Stays in the same status entry.", "Switches are no longer separate items, and old ones were merged. Switches made while Discord was closed are caught on open."],
  ] },
  { version: "2.18.1", items: [
    ["fixed", "status", "Troca de plataforma", "Registra quando o VIP muda de aparelho.", "Ex.: do celular pro PC, sem mudar o status. Só conta depois de 1 minuto, pra ignorar piscadas.", "Platform switch", "Logs when a VIP changes device.", "E.g. phone to PC without a status change. Only counts after 1 minute, to skip blips."],
  ] },
  { version: "2.18.0", items: [
    ["new", "group", "Amigos neste servidor", "Veja quais amigos estão num servidor.", "Escolha no Início ou com o botão direito no servidor. Mostra quem está online, apelido e desde quando está lá.", "Friends in this server", "See which friends are in a server.", "Pick it on Home or right-click a server. Shows who's online, nickname and since when."],
    ["new", "search", "Conhecidos", "Quem você já teve contato no servidor, com etiqueta.", "Cada etiqueta diz de onde você conhece a pessoa, bloqueados inclusos. Dá pra filtrar por etiqueta, e a busca só roda quando você pede.", "Acquaintances", "People you've interacted with in a server, tagged.", "Each tag says where you know them from, blocked included. Filter by tag, and the search only runs when you ask."],
    ["new", "archive", "Conversas fechadas", "O Lurk lembra de quem esteve nas suas DMs.", "Mesmo depois de fechar a conversa. Dá pra importar as antigas do pacote de dados do Discord, lendo só quem participava.", "Closed conversations", "Lurk remembers who was in your DMs.", "Even after you close them. Old ones can be imported from your Discord data package, reading only participants."],
  ] },
  { version: "2.17.2", items: [
    ["fixed", "person", "Nome dos VIPs", "Sem trocas falsas pra \"—\".", "Perfis que chegam sem nome por um tempo são ignorados, e os registros falsos foram limpos.", "VIP names", "No more fake changes to \"—\".", "Profiles that briefly arrive without a name are ignored, and fake entries were cleaned up."],
  ] },
  { version: "2.17.1", items: [
    ["fixed", "notes", "Status personalizado", "Ficar ausente não conta mais como remover.", "Só registra a remoção depois de 10 minutos online sem status. Os falsos foram apagados.", "Custom status", "Going idle no longer counts as removing it.", "Removal is only logged after 10 minutes online with no status. Fake entries were deleted."],
  ] },
  { version: "2.17.0", items: [
    ["new", "notes", "Status personalizado", "Registra quando o VIP define, muda ou remove.", "Mostra o antes e o depois, com o emoji. Mudanças feitas com o Discord fechado aparecem quando você volta.", "Custom status", "Logs when a VIP sets, changes or clears it.", "Shows before and after, with the emoji. Changes made while Discord was closed show up when you're back."],
    ["new", "headset", "Aba Calls", "Todas as calls dos VIPs num lugar só.", "A mais recente no topo, a de agora marcada ao vivo, com contador de novidades.", "Calls tab", "All VIP calls in one place.", "Newest on top, the current one marked live, with an unread counter."],
    ["new", "clock", "Depois da call", "Mostra quem saiu logo depois do VIP.", "O Lurk segue o canal por mais 3 minutos e registra quem saiu e quanto tempo depois.", "After the call", "Shows who left right after the VIP.", "Lurk watches the channel 3 more minutes and logs who left and how long after."],
    ["improved", "globe", "Calls em outros servidores", "Percebe calls dos VIPs sem abrir o servidor.", "Usa o resumo que o Discord manda de tempos em tempos. Nesses casos as mudanças chegam com atraso.", "Calls in other servers", "Catches VIP calls without opening the server.", "Uses the periodic summary Discord sends. Changes arrive with a delay in those cases."],
    ["improved", "person", "Foto do VIP", "Tocar abre o perfil no Discord.", "A foto grande no perfil do VIP abre o perfil da pessoa.", "VIP photo", "Tapping opens the Discord profile.", "The large photo on the VIP page opens their profile."],
    ["improved", "group", "Companhias de call", "Continua certa quando a pessoa troca de nome.", "A lista é guardada pelo ID, e os nomes anteriores aparecem em \"Também\".", "Call companions", "Stays right when someone renames.", "The list is stored by ID, and previous names show under \"Also\"."],
  ] },
  { version: "2.16.1", items: [
    ["fixed", "speaker", "Áudio na call", "Mostra como a pessoa terminou a call.", "Mutar e desativar o áudio não viram mais dois registros no mesmo instante.", "Call audio", "Shows how the person ended the call.", "Muting and deafening no longer create two entries at once."],
    ["improved", "routine", "Tempo de resposta", "Mais preciso na Rotina.", "Mede quanto cada um leva pra responder depois de um tempo parado, não cada mensagem rápida.", "Reply time", "More accurate in Routine.", "Measures how long each takes to reply after a pause, not every quick message."],
  ] },
  { version: "2.16.0", items: [
    ["new", "search", "Busca geral", "Procura uma pessoa ou texto em todo o Lurk.", "Fica no topo do Início e busca em VIPs, mensagens, menções, calls e solicitações.", "Global search", "Find a person or text across Lurk.", "At the top of Home, searching VIPs, messages, mentions, calls and requests."],
    ["new", "sparkle", "Resumo da semana", "Os números dos últimos 7 dias.", "Quem mais digitou e apagou, VIPs mais online e em call, e mais. Só carrega quando você abre.", "Weekly summary", "The numbers from the last 7 days.", "Who typed and deleted most, VIPs most online and in calls, and more. Only loads when opened."],
    ["new", "routine", "Dia do VIP", "Tudo que o VIP fez no dia, em ordem.", "Status, calls, mensagens, perfil e digitação numa linha do tempo. Dá pra navegar entre os dias.", "VIP day", "Everything a VIP did in a day, in order.", "Status, calls, messages, profile and typing on one timeline. Browse between days."],
    ["new", "group", "Companhias de call", "Com quem o VIP mais fica em call.", "Ranking com número de calls, tempo juntos e a última vez.", "Call companions", "Who a VIP spends the most call time with.", "Ranked by calls, time together and last time."],
    ["new", "bell", "Aviso por combinação", "Avisa quando o VIP estiver em call com alguém.", "Use o sino ao lado de cada pessoa da call.", "Combo alert", "Alerts when a VIP is in a call with someone.", "Use the bell next to each person in the call."],
    ["new", "shield", "Saúde do Lurk", "Mostra o que está funcionando.", "Se algo parar depois de uma atualização do Discord, o Lurk avisa uma vez.", "Lurk health", "Shows what's working.", "If something breaks after a Discord update, Lurk tells you once."],
    ["new", "moon", "Horário de silêncio", "Um horário sem avisos.", "Vem desligado, e tudo continua sendo registrado.", "Quiet hours", "A time window with no alerts.", "Off by default, and everything is still logged."],
    ["new", "userPlus", "Pedidos enviados", "Seus pedidos sem resposta.", "Com há quanto tempo foi enviado, dados da conta e botão pra cancelar.", "Sent requests", "Your unanswered friend requests.", "With how long ago, account details and a cancel button."],
    ["new", "userX", "Pedidos recusados", "Quem recusou o seu pedido.", "Mostra quando você pediu e quanto tempo a pessoa levou pra recusar.", "Declined requests", "Who declined your request.", "Shows when you asked and how long they took to decline."],
    ["new", "archive", "Exportar histórico", "Salva tudo de um VIP num arquivo.", "Fica no perfil do VIP.", "Export history", "Saves everything about a VIP to a file.", "On the VIP page."],
    ["new", "sparkle", "Boas-vindas", "Uma tela curta na primeira vez.", "Explica o que já funciona e o que vale ligar.", "Welcome", "A short screen on first launch.", "Explains what works and what's worth turning on."],
    ["improved", "star", "Reações no perfil", "Mensagens do VIP mostram as reações.", "Com o filtro \"Reações\".", "Reactions on profile", "VIP messages show reactions.", "With a \"Reactions\" filter."],
  ] },
  { version: "2.15.0", items: [
    ["new", "headset", "Quem está na call", "O VIP no topo, com mudo, tela e câmera.", "Cada pessoa tem botão de perfil e mostra quantas calls já fez com o VIP. Canais com limite mostram os lugares ocupados.", "Who's in the call", "The VIP on top, with mute, screen and camera.", "Each person has a profile button and shows how many calls they shared with the VIP. Limited channels show seats taken."],
    ["new", "star", "Reações dos VIPs", "Aparecem em Mensagens, inclusive no seu privado.", "Se o VIP tirar a reação, mostra quanto tempo ela ficou. Tem aviso opcional pra isso.", "VIP reactions", "Shown in Messages, including your DMs.", "If the VIP removes it, shows how long it stayed. Optional alert for that."],
    ["new", "eye", "Visto invisível", "Substitui o \"offline há…\" quando o VIP é pego.", "Conta desde a última atividade e fica até a pessoa aparecer online de novo.", "Seen invisible", "Replaces \"offline for…\" when a VIP is caught.", "Counts from the last activity and stays until they show up online again."],
    ["improved", "eye", "Detectar invisível", "Pega também por call, reação e edição.", "Vale pra VIPs que não são seus amigos.", "Invisible detection", "Also catches calls, reactions and edits.", "Works for VIPs who aren't your friends too."],
    ["improved", "star", "VIPs na call", "Marcados com estrela.", "No lugar do texto.", "VIPs in calls", "Marked with a star.", "Instead of text."],
    ["improved", "notes", "Mensagens do privado", "Só as editadas e apagadas.", "As normais você já viu. A busca continua achando tudo.", "DM messages", "Only edited and deleted ones.", "You've already seen the rest. Search still finds everything."],
    ["fixed", "clock", "Call ao recarregar", "Continua sendo a mesma call.", "Calls divididas antes foram juntadas.", "Call on reload", "Stays the same call.", "Previously split calls were merged."],
    ["fixed", "clock", "Offline há…", "Aparece mesmo se o Lurk estava fechado.", "Conta da última vez que o Lurk viu a pessoa online.", "Offline for…", "Shows even if Lurk was closed.", "Counts from the last time Lurk saw them online."],
    ["fixed", "eye", "Invisível em call", "Um registro só por call.", "Antes repetia a cada 5 minutos. Os repetidos foram juntados.", "Invisible in a call", "One entry per call.", "It used to repeat every 5 minutes. Duplicates were merged."],
    ["fixed", "headset", "Calls já em andamento", "Aparecem certinho.", "Inclui VIPs que não são seus amigos. Confere a cada 15 segundos.", "Ongoing calls", "Now show up properly.", "Includes VIPs who aren't your friends. Checked every 15 seconds."],
  ] },
  { version: "2.14.0", items: [
    ["new", "userX", "Desistiram", "Quem desiste mais de uma vez ganha etiqueta.", "Ex.: \"2ª vez\". Tocar mostra as anteriores.", "Gave up", "Repeat cancelers get a tag.", "E.g. \"2nd time\". Tap to see earlier ones."],
    ["improved", "userPlus", "Desistiram em Solicitações", "Saiu de \"Desconhecidos\" e foi pra Solicitações.", "Os dois ligam e desligam juntos, e o contador inclui os dois.", "Gave up under Requests", "Moved from \"Strangers\" into Requests.", "Both toggle together, and the counter includes both."],
    ["improved", "userX", "Pedidos cancelados", "Card mais claro e tocável.", "Quando pediu e quando cancelou em linhas separadas. Tocar abre o perfil.", "Canceled requests", "Clearer, tappable card.", "When they asked and canceled on separate lines. Tap opens the profile."],
    ["improved", "trash", "Removidos antes da 2.13", "Voltaram pra Removidos recentemente.", "Com o prazo reiniciado pra você restaurar.", "Removed before 2.13", "Back in Recently removed.", "With the deadline restarted so you can restore."],
  ] },
  { version: "2.13.0", items: [
    ["new", "trash", "Removidos recentemente", "VIPs removidos ficam 7 dias guardados.", "Dá pra desfazer, restaurar ou apagar na hora. O prazo é ajustável.", "Recently removed", "Removed VIPs are kept for 7 days.", "Undo, restore or delete right away. The window is adjustable."],
    ["new", "ban", "Ignorar no Lurk", "Pare de registrar um canal ou servidor.", "Botão direito no canal, categoria ou servidor. O que já foi salvo continua.", "Ignore in Lurk", "Stop logging a channel or server.", "Right-click a channel, category or server. Saved data stays."],
    ["improved", "trash", "Remover com histórico", "Escolha apagar tudo ao remover.", "Pelo perfil do VIP.", "Remove with history", "Choose to wipe everything when removing.", "From the VIP page."],
    ["improved", "ban", "Grupos ignorados", "Param de registrar tudo.", "Não só o digitou e apagou.", "Ignored groups", "Stop logging everything.", "Not just typed and deleted."],
    ["improved", "search", "Solicitações", "Novo nome e busca por nome ou @.", "\"Amigos\" virou \"Solicitações\".", "Requests", "New name and search by name or @.", "\"Friends\" became \"Requests\"."],
  ] },
  { version: "2.12.0", items: [
    ["new", "globe", "Servidores em comum", "Aviso quando o VIP entra ou sai.", "Mostra entrada, saída e quanto tempo ficou. Vem desligado.", "Shared servers", "Alert when a VIP joins or leaves.", "Shows join, leave and how long they stayed. Off by default."],
    ["new", "gear", "Avisos padrão", "Escolha os avisos de cada VIP novo.", "Dá pra aplicar o padrão nos VIPs que já estão na lista.", "Default alerts", "Pick alerts for each new VIP.", "Can be applied to existing VIPs too."],
    ["improved", "trash", "Botão Remover", "No perfil do VIP.", "Junto de Mensagem, Rotina, Galeria e Notas.", "Remove button", "On the VIP page.", "Next to Message, Routine, Gallery and Notes."],
    ["improved", "bell", "Avisos fora do normal", "Vêm desligados nos VIPs novos.", "Hora incomum e tempo online acima do normal.", "Unusual alerts", "Off for new VIPs.", "Unusual hour and longer than usual online."],
  ] },
  { version: "2.11.1", items: [
    ["improved", "notes", "Mensagens editadas", "Versões numa linha do tempo.", "Com o tempo que a pessoa levou entre uma edição e outra.", "Edited messages", "Versions on a timeline.", "With how long between each edit."],
  ] },
  { version: "2.11.0", items: [
    ["new", "notes", "Notas", "Notas e datas importantes de cada VIP.", "No dia, o Lurk avisa ao abrir o Discord ou à meia-noite.", "Notes", "Notes and key dates for each VIP.", "On the day, Lurk alerts when Discord opens or at midnight."],
    ["new", "gallery", "Galeria", "Fotos, banners e mídias de cada VIP.", "Separados por data.", "Gallery", "Photos, banners and media for each VIP.", "Sorted by date."],
    ["new", "bell", "Fora do normal", "Avisa hora incomum ou tempo online acima do normal.", "Liga por VIP em \"Avisar quando\".", "Out of the ordinary", "Alerts on unusual hours or long online time.", "Turn on per VIP in \"Alert when\"."],
    ["new", "routine", "O que esperar", "Previsão de quando o VIP sai ou volta.", "Ex.: \"costuma sair por volta das 0h30\".", "What to expect", "Guess when a VIP leaves or returns.", "E.g. \"usually leaves around 12:30 AM\"."],
    ["new", "routine", "Tempo de resposta", "Quanto cada um leva pra responder.", "E quanto tempo vocês ficam online juntos.", "Reply time", "How long each of you takes to reply.", "And how long you're online together."],
    ["improved", "person", "Perfil do VIP", "Mais enxuto.", "Botões Mensagem, Rotina, Galeria e Notas. Remover foi pro fim.", "VIP page", "Leaner.", "Message, Routine, Gallery and Notes buttons. Remove moved to the end."],
    ["improved", "sparkle", "Interface", "Filtros, teclado e textos revisados.", "Filtros nunca cortam, abas mudam com as setas e os textos ficaram mais curtos.", "Interface", "Filters, keyboard and copy reworked.", "Filters never clip, tabs switch with arrows and copy is shorter."],
    ["fixed", "gallery", "Mídias dos VIPs", "Voltaram a abrir.", "Fotos e banners salvos apareciam como \"?\".", "VIP media", "Open again.", "Saved photos and banners showed as \"?\"."],
  ] },
  { version: "2.10.2", items: [
    ["improved", "clock", "Apagadas e editadas", "Mostram quando foram enviadas.", "E quanto tempo ficaram no ar.", "Deleted and edited", "Show when they were sent.", "And how long they stayed up."],
  ] },
  { version: "2.10.1", items: [
    ["improved", "gallery", "Histórico de fotos", "Guarda todas as fotos e banners.", "Na pasta Perfil de cada VIP, com limite próprio. A atual nunca é apagada.", "Photo history", "Keeps every photo and banner.", "In each VIP's Profile folder, with its own limit. The current one is never deleted."],
  ] },
  { version: "2.10.0", items: [
    ["new", "gallery", "Mídia nas mensagens", "Fotos, vídeos e GIFs aparecem direto.", "Clique pra ampliar ou abrir na pasta.", "Media in messages", "Photos, videos and GIFs show inline.", "Click to enlarge or open the folder."],
    ["new", "storage", "LurkMedia", "Anexos dos VIPs salvos no PC.", "Continuam lá mesmo se a mensagem for apagada. Limites ajustáveis.", "LurkMedia", "VIP attachments saved on your PC.", "They stay even if the message is deleted. Adjustable limits."],
    ["fixed", "gallery", "Foto anterior", "Não some mais ao trocar.", "Guarda a atual e a anterior.", "Previous photo", "No longer lost on change.", "Keeps the current and previous one."],
  ] },
  { version: "2.9.4", items: [
    ["fixed", "notes", "Apagadas e editadas", "Registro mais confiável.", "Mensagens dos VIPs, ghost pings e respostas apagadas não se perdem mais.", "Deleted and edited", "More reliable logging.", "VIP messages, ghost pings and deleted replies no longer get lost."],
  ] },
  { version: "2.9.3", items: [
    ["improved", "notes", "Mensagens dos VIPs", "\"Tudo\" mostra todas as mensagens.", "Os filtros continuam.", "VIP messages", "\"All\" shows every message.", "Filters stay."],
  ] },
  { version: "2.9.2", items: [
    ["improved", "shield", "Digitou e apagou em servidores", "Vem desligado e mostra os riscos.", "Foi desligado pra todos. Ligue de novo em Ajustes › Lista VIP.", "Typed and deleted in servers", "Off by default, with risks shown.", "Turned off for everyone. Re-enable in Settings › VIP list."],
    ["improved", "shield", "Menos chamadas", "Perfis buscados com menos frequência.", "Um de cada vez, e recusas em lote com intervalos.", "Fewer requests", "Profiles fetched less often.", "One at a time, and batch declines are spaced out."],
  ] },
  { version: "2.9.1", items: [
    ["fixed", "storage", "PTB e Canary", "Dados separados do Discord principal.", "Nada some com os dois abertos. Começam com uma cópia.", "PTB and Canary", "Data kept apart from main Discord.", "Nothing is lost with both open. They start from a copy."],
  ] },
  { version: "2.9.0", items: [
    ["new", "routine", "Rotina", "Os hábitos de cada VIP.", "Mapa de frequência, horários, média online e se usa PC ou celular.", "Routine", "Each VIP's habits.", "Activity map, hours, average online time and PC vs phone."],
    ["new", "ninja", "Modo discreto", "Esconde o Lurk sem parar de registrar.", "Ctrl+Shift+L, e pode ligar sozinho ao transmitir a tela.", "Discreet mode", "Hides Lurk without stopping logging.", "Ctrl+Shift+L, and can turn on when you share your screen."],
    ["new", "userX", "Já recusados", "Mostra quando você recusou antes.", "Dá pra mandar direto pro Spam.", "Declined before", "Shows when you declined before.", "Can send them straight to Spam."],
  ] },
  { version: "2.8.3", items: [
    ["improved", "button", "Voltar", "Mantém aba, filtros e posição.", "Tudo volta ao padrão ao reabrir.", "Back", "Keeps tab, filters and scroll.", "Everything resets when reopened."],
  ] },
  { version: "2.8.2", items: [
    ["fixed", "sidebar", "Alinhamento", "Janelas e etiquetas alinhadas.", "Com ou sem barra de rolagem.", "Alignment", "Windows and tags aligned.", "With or without a scrollbar."],
    ["improved", "sidebar", "Abas roláveis", "Degradê indica que dá pra rolar.", "A aba aberta fica sempre visível.", "Scrollable tabs", "A fade shows you can scroll.", "The open tab stays visible."],
  ] },
  { version: "2.8.1", items: [
    ["improved", "status", "Bolinhas de status", "Mesmas formas do Discord.", "E contadores menores e mais legíveis.", "Status dots", "Same shapes as Discord.", "And smaller, clearer counters."],
    ["fixed", "keyboard", "Status no Digitou e apagou", "Mostra o status atual.", "Não o de quando a pessoa digitou.", "Status in Typed and deleted", "Shows the current status.", "Not the one from when they typed."],
  ] },
  { version: "2.8.0", items: [
    ["new", "bell", "Novidades destacadas", "Contador em cada aba com o que não foi visto.", "Itens novos ficam destacados nas listas.", "Highlights", "A counter on each tab for unseen items.", "New items are highlighted in lists."],
    ["new", "hash", "Mensagem em servidor", "Aviso quando o VIP manda mensagem num servidor.", "Em \"Avisar quando\".", "Server message", "Alert when a VIP posts in a server.", "In \"Alert when\"."],
  ] },
  { version: "2.7.3", items: [
    ["improved", "sidebar", "Pedidos", "Spam no topo e filtros mais curtos.", "E espaçamento igual em cima e embaixo.", "Requests", "Spam on top and shorter filters.", "And even top and bottom spacing."],
  ] },
  { version: "2.7.2", items: [
    ["improved", "shield", "Aceitar desconhecido", "Pede confirmação.", "Quando não há amigos em comum. Erros ficaram mais claros.", "Accept a stranger", "Asks for confirmation.", "When there are no mutual friends. Errors are clearer."],
  ] },
  { version: "2.7.0", items: [
    ["new", "person", "Histórico de perfil", "Registra nome, @ e foto.", "Sempre que o VIP muda.", "Profile history", "Logs name, @ and photo.", "Whenever the VIP changes them."],
    ["new", "personBell", "Monitorar perfil", "Confere um VIP a cada 15 minutos.", "Contas conectadas, bio, pronomes e banner.", "Watch profile", "Checks one VIP every 15 minutes.", "Connected accounts, bio, pronouns and banner."],
    ["new", "userPlus", "Filtros de pedidos", "Filtros rápidos e recusa em lote.", "Amigos em comum, conta nova e possível bot.", "Request filters", "Quick filters and batch decline.", "Mutual friends, new account and possible bot."],
  ] },
  { version: "2.6.0", items: [
    ["new", "userPlus", "Pedidos e remoções", "Pedidos pendentes e quem te removeu.", "Com contador. Ative em Ajustes › Amigos.", "Requests and removals", "Pending requests and who removed you.", "With a counter. Turn on in Settings › Friends."],
    ["new", "person", "Card de pedido", "Idade da conta, amigos e servidores em comum.", "Aceite, recuse ou veja o perfil direto do card.", "Request card", "Account age, mutual friends and servers.", "Accept, decline or view the profile from the card."],
    ["new", "shield", "Filtro anti-spam", "Manda pro Spam por servidor.", "E, se quiser, os possíveis bots.", "Anti-spam filter", "Sends to Spam by server.", "And possible bots, if you want."],
    ["improved", "button", "Fechar", "Pelo X no canto.", "No topo à direita.", "Close", "With the X in the corner.", "Top right."],
    ["fixed", "sidebar", "Barra de rolagem", "Igual à do Discord.", "No lugar da branca do sistema.", "Scrollbar", "Matches Discord.", "Instead of the white system one."],
  ] },
  { version: "2.5.0", items: [
    ["new", "archive", "Arquivo morto", "Mensagens antigas vão pra LurkArchives.", "Em vez de serem apagadas.", "Archive", "Old messages move to LurkArchives.", "Instead of being deleted."],
    ["new", "search", "Busca nas mensagens", "Procure nas mensagens dos VIPs.", "Inclusive no arquivo morto.", "Message search", "Search VIP messages.", "Archive included."],
    ["new", "storage", "Armazenamento", "Todos os limites num lugar.", "Em Ajustes › Armazenamento.", "Storage", "All limits in one place.", "In Settings › Storage."],
    ["improved", "storage", "Mais leve", "Dados em arquivos separados.", "E o tempo em call com cada pessoa fica guardado pra sempre.", "Lighter", "Data split into separate files.", "And call time with each person is kept forever."],
  ] },
  { version: "2.4.0", items: [
    ["new", "clock", "Offline há…", "Aparece embaixo do nome nas DMs.", "E, se quiser, o online há… no topo da conversa e nos membros.", "Offline for…", "Shows under the name in DMs.", "And optionally online for… atop chats and in member lists."],
  ] },
  { version: "2.3.1", items: [
    ["improved", "refresh", "Atualizações", "Sistema de atualização melhorado.", "Mais confiável.", "Updates", "Improved update system.", "More reliable."],
  ] },
  { version: "2.3.0", items: [
    ["new", "refresh", "Atualização automática", "O Lurk se atualiza sozinho.", "E você escolhe se quer ver as novidades depois.", "Auto update", "Lurk updates itself.", "And you choose whether to see what's new after."],
  ] },
];
const { Webpack, Patcher, React, Components, UI, DOM, ContextMenu, Logger: BdLogger } = new BdApi(PLUGIN);
const Logger = { ...BdLogger, log: (...a) => BdLogger.log(...a), warn: (...a) => BdLogger.warn(...a), info: (...a) => BdLogger.info(...a), error: (...a) => { try { recordError(typeof a[0] === "string" ? a[0] : "error", a.find((x) => x instanceof Error) || a[a.length - 1]); } catch {} BdLogger.error(...a); } };
let sealed = false;
const RawData = {
  load: (file, key) => BdApi.Data.load(file + SUFFIX, key),
  save: (file, key, value) => { if (!sealed) BdApi.Data.save(file + SUFFIX, key, value); },
  delete: (file, key) => { if (!sealed) BdApi.Data.delete(file + SUFFIX, key); },
};
const Files = (() => {
  const fs = () => require("fs");
  const path = () => require("path");
  const api = {
    join: (...parts) => path().join(...parts),
    inPlugins: (name) => path().join(BdApi.Plugins.folder, name),
    exists: (p) => { try { return !!p && fs().existsSync(p); } catch { return false; } },
    stat: (p) => { try { const st = fs().statSync(p); return { size: st.size, at: st.mtimeMs, file: st.isFile(), dir: st.isDirectory() }; } catch { return null; } },
    list: (p) => { try { return fs().readdirSync(p); } catch { return []; } },
    mkdir: (p) => { if (!api.exists(p)) fs().mkdirSync(p, { recursive: true }); return p; },
    move: (from, to) => fs().renameSync(from, to),
    remove: (p) => { const st = api.stat(p); if (!st) return; if (st.dir) fs().rmSync(p, { recursive: true, force: true }); else fs().unlinkSync(p); },
    read: (p, text) => new Promise((resolve, reject) => {
      const done = (err, out) => {
        if (err) return reject(err);
        if (!text && typeof out === "string") return reject(new Error("binary read returned text"));
        resolve(out);
      };
      try {
        const f = fs();
        if (typeof f.readFile === "function") f.readFile(p, text ? "utf8" : null, done);
        else done(null, f.readFileSync(p, text ? "utf8" : null));
      } catch (e) { reject(e); }
    }),
    write: (p, content) => new Promise((resolve, reject) => {
      try {
        const f = fs();
        if (typeof f.writeFile === "function") f.writeFile(p, content, (err) => (err ? reject(err) : resolve()));
        else { f.writeFileSync(p, content); resolve(); }
      } catch (e) { reject(e); }
    }),
    writeSync: (p, content) => fs().writeFileSync(p, content),
  };
  return api;
})();
const MAIN_FILE = "Lurk";
const GROUP_KEYS = {
  LurkState: ["uptime", "aliveAt", "vipSeen", "vipVoiceLive", "vipInvisAct", "vipCustomStatus", "seenMap", "feedTab", "alertLog", "diagnostico", "diagFriendAction", "actWatch"],
  LurkRoutine: ["vipFreq", "vipFreqX", "vipDaily", "vipOnline", "vipReplies"],
  LurkRequests: ["reqProfiles", "reqPending", "reqOutgoing", "friendSnapshot", "contactBook", "appIcons"],
};
const GROUP_WAIT = { LurkState: 12000, LurkRoutine: 20000, LurkRequests: 6000 };
const GROUP_OF = new Map(Object.entries(GROUP_KEYS).flatMap(([file, keys]) => keys.map((key) => [key, file])));
const keyBase = (key) => String(key).replace(/_(\d{15,}|unknown)$/, "");
const groups = new Map();
function groupStore(file) {
  let g = groups.get(file);
  if (!g) { g = { file, obj: RawData.load(file, "data") || {}, dirty: false, timer: null }; groups.set(file, g); }
  return g;
}
function flushGroup(g) {
  clearTimeout(g.timer);
  g.timer = null;
  if (!g.dirty) return;
  g.dirty = false;
  RawData.save(g.file, "data", g.obj);
}
const flushGroups = () => { for (const g of groups.values()) try { flushGroup(g); } catch (e) { Logger.error("group save", e); } };
function touchGroup(g) {
  g.dirty = true;
  if (!g.timer) g.timer = setTimeout(() => { try { flushGroup(g); } catch (e) { Logger.error("group save", e); } }, GROUP_WAIT[g.file] || 8000);
}
const Data = {
  load: (key) => {
    const file = GROUP_OF.get(keyBase(key));
    if (!file) return RawData.load(MAIN_FILE, key);
    const g = groupStore(file);
    return key in g.obj ? g.obj[key] : RawData.load(MAIN_FILE, key);
  },
  save: (key, value) => {
    if (value === undefined || sealed) return;
    const file = GROUP_OF.get(keyBase(key));
    if (!file) { RawData.save(MAIN_FILE, key, value); return; }
    const g = groupStore(file);
    g.obj[key] = value;
    touchGroup(g);
  },
  delete: (key) => {
    const file = GROUP_OF.get(keyBase(key));
    if (file) { const g = groupStore(file); if (key in g.obj) { delete g.obj[key]; touchGroup(g); } }
    if (RawData.load(MAIN_FILE, key) !== undefined) RawData.delete(MAIN_FILE, key);
  },
};
function migrateGroups() {
  if (!require("fs").existsSync(Files.inPlugins(`${MAIN_FILE}${SUFFIX}.config.json`))) return 0;
  const raw = safe(() => JSON.parse(require("fs").readFileSync(Files.inPlugins(`${MAIN_FILE}${SUFFIX}.config.json`), "utf8")));
  if (!raw) return 0;
  const moved = Object.keys(raw).filter((key) => GROUP_OF.has(keyBase(key)));
  if (!moved.length) return 0;
  const files = new Set();
  for (const key of moved) {
    const file = GROUP_OF.get(keyBase(key));
    const g = groupStore(file);
    if (!(key in g.obj)) { g.obj[key] = raw[key]; g.dirty = true; }
    files.add(file);
  }
  flushGroups();
  for (const file of files) {
    const back = safe(() => JSON.parse(require("fs").readFileSync(Files.inPlugins(`${file}${SUFFIX}.config.json`), "utf8")))?.data;
    if (!back || moved.some((key) => GROUP_OF.get(keyBase(key)) === file && !(key in back))) return 0;
  }
  for (const key of moved) RawData.delete(MAIN_FILE, key);
  return moved.length;
}
const h = React.createElement;

const errLog = { list: null, timer: null };
function recordError(where, e) {
  try {
    if (!e) return;
    const msg = String(e?.message || e).slice(0, 160);
    const frame = String(e?.stack || "").split("\n").slice(1, 3).map((x) => x.trim().replace(/^at\s+/, "").replace(/\(?(?:[^()]*[\\/])?([^\\/()]+:\d+:\d+)\)?$/, "$1")).join(" | ").slice(0, 200);
    const key = `${where}|${msg}|${frame}`;
    if (!errLog.list) errLog.list = [];
    const it = errLog.list.find((x) => x.key === key);
    if (it) { it.n++; it.last = Date.now(); }
    else { errLog.list.unshift({ key, where, msg, frame, n: 1, first: Date.now(), last: Date.now() }); if (errLog.list.length > 40) errLog.list.length = 40; }
    if (!errLog.timer) errLog.timer = setTimeout(flushErrors, 4000);
  } catch {}
}
function flushErrors() {
  clearTimeout(errLog.timer);
  errLog.timer = null;
  if (!errLog.list?.length) return;
  try {
    const old = Data.load(k("errorLog")) || [];
    const merged = [...errLog.list];
    for (const o of old) if (!merged.some((x) => x.key === o.key)) merged.push(o);
    errLog.list = merged.slice(0, 40).map((x) => ({ ...x, v: x.v || VERSION }));
    Data.save(k("errorLog"), errLog.list);
  } catch {}
}
const safe = (fn) => { try { return fn() ?? null; } catch (e) { recordError("safe", e); return null; } };
const store = (name) => safe(() => Webpack.getStore(name));
const UserStore = store("UserStore");
const ChannelStore = store("ChannelStore");
const GuildStore = store("GuildStore");
const ApplicationStore = store("ApplicationStore");
const RelationshipStore = store("RelationshipStore");
const SelectedChannelStore = store("SelectedChannelStore");
const MessageRequestStore = store("MessageRequestStore");
const SpamRequestStore = store("SpamMessageRequestStore");
const PresenceStore = store("PresenceStore");
const MessageStore = store("MessageStore");
const VoiceStateStore = store("VoiceStateStore");
const CallStore = store("CallStore");
const UserGuildSettingsStore = store("UserGuildSettingsStore");
const RunningGameStore = store("RunningGameStore");
const SelfPresenceStore = store("SelfPresenceStore");
const UserProfileStore = store("UserProfileStore");
const GuildMemberStore = store("GuildMemberStore");
const PrivateChannelSortStore = store("PrivateChannelSortStore");
const Dispatcher = UserStore?._dispatcher;

const Spinner = Components.Spinner;
const SPINNER_TYPES = Object.keys(Spinner?.Type || {});

const upperContainerModule = safe(() => Webpack.getModule((m) => m?.upperContainer && m?.iconWrapper));
const transitionTo = safe(() =>
  Webpack.getByStrings("transitionTo - Transitioning to", { searchExports: true })
  || Webpack.getModule((m) => typeof m?.transitionTo === "function")?.transitionTo);
const PrivateChannelActions = safe(() => Webpack.getModule((m) => typeof m?.openPrivateChannel === "function"));
const RelationshipActions = safe(() => Webpack.getModule((m) => typeof m?.removeRelationship === "function" && typeof m?.addRelationship === "function"));
const byStringsExport = (...str) => safe(() => Webpack.getModule(Webpack.Filters.byStrings(...str), { searchExports: true }));
const ProfileActions = safe(() => Webpack.getModule((m) => typeof m?.fetchProfile === "function"))
  || (() => { const fn = byStringsExport("USER_PROFILE_FETCH_START"); return typeof fn === "function" ? { fetchProfile: fn, via: "strings" } : null; })();
const UserProfileModal = safe(() => Webpack.getModule((m) => typeof m?.openUserProfileModal === "function"))
  || (() => { const fn = byStringsExport("USER_PROFILE_MODAL_OPEN"); return typeof fn === "function" ? { openUserProfileModal: fn, via: "strings" } : null; })();
const isRest = (m) => !!m && typeof m === "object" && typeof m.get === "function" && typeof m.post === "function" && typeof m.put === "function" && typeof m.del === "function" && typeof m.patch === "function";
const RestAPI = safe(() => Webpack.getModule((m) => typeof m?.get === "function" && typeof m?.getAPIBaseURL === "function"))
  || safe(() => Webpack.getModule(isRest, { searchExports: true }))
  || safe(() => Webpack.getModule((m) => isRest(m?.HTTP))?.HTTP);
const apiState = { until: 0, hits: 0 };
const apiPaused = () => Date.now() < apiState.until;
async function bgGet(o) {
  if (sealed || apiPaused() || !RestAPI?.get) { const e = new Error("paused"); e.status = 429; e.paused = true; throw e; }
  try {
    const r = await RestAPI.get(o);
    apiState.hits = 0;
    return r;
  } catch (e) {
    if ((e?.status || e?.statusCode) === 429) {
      const asked = (Number(e?.body?.retry_after || e?.retry_after) || 0) * 1000;
      apiState.hits = Math.min(apiState.hits + 1, 6);
      apiState.until = Date.now() + Math.max(asked + 1000, 60000 * 2 ** (apiState.hits - 1)) + Math.random() * 5000;
    }
    throw e;
  }
}
const UserFetcher = safe(() => Webpack.getModule((m) => typeof m?.getUser === "function" && typeof m?.fetchCurrentUser === "function"));
const GatewayModule = safe(() => Webpack.getByKeys("getSocket"));

const SoundUtils = (() => {
  const raw = safe(() => Webpack.getModule((m) => typeof m?.playSound === "function"))
    || safe(() => Webpack.getModule(Webpack.Filters.bySource(".disableSounds)", ".getSoundpack()", "Unable to find sound for pack name")));
  if (!raw) return null;
  if (typeof raw.playSound === "function") return { play: raw.playSound, create: raw.createSound, via: "props" };
  const fns = Object.values(raw).filter((v) => typeof v === "function");
  const play = fns.find((f) => String(f).includes("playWithListener"));
  const create = fns.find((f) => String(f).includes(";return new "));
  return play || create ? { play, create, via: "source" } : null;
})();
const ReactDOMClient = safe(() => (BdApi.ReactDOM?.createRoot ? BdApi.ReactDOM : Webpack.getByKeys("createRoot", "hydrateRoot")));

const TYPING_TIMEOUT = 12000;
const DISCORD_SOUNDS = ["message1", "message2", "message3", "mention1", "mention2", "mention3", "ddm", "user_join", "user_leave", "ptt_start", "ptt_stop", "stream_started", "activity_launch", "reconnect", "mute", "unmute"];
const DEFAULTS = {

  trackGroupDMs: true,
  trackUnknownChannels: true,
  recordPresence: true,
  mergeWindow: 60,
  minDuration: 0,
  sentLaterWindow: 10,
  maxEntries: 2000,

  showGuildBarAvatar: true,
  hideWhenChannelOpen: true,
  spinnerType: SPINNER_TYPES.includes("PULSING_ELLIPSIS") ? "PULSING_ELLIPSIS" : (SPINNER_TYPES[0] || ""),

  startToast: false,
  startDesktop: false,
  startSound: false,

  notifyToast: false,
  notifyDesktop: false,
  notifySound: false,
  notifyEachAttempt: false,

  flashToast: true,
  flashDesktop: false,
  flashSound: false,

  soundSource: "beep",
  discordSound: "message1",
  soundVolume: 40,

  vipTrackServers: false,
  vipRecordMessages: true,
  vipRemovedDays: 7,
  vipToast: true,
  vipDesktop: true,
  vipSound: false,
  vipMaxMessages: 2000,
  mediaSave: true,
  mediaMaxTotalMB: 2048,
  mediaMaxFileMB: 50,
  mediaMaxProfileMB: 500,
  datesNotifyAt: "",
  vipMaxEvents: 2000,
  vipMaxActs: 3000,
  vipMergeOthers: false,
  vipActGames: true,
  vipActMusic: true,
  vipActOther: true,
  vipMaxVoice: 500,
  mentionMax: 1000,
  callMaxSessions: 1000,
  vipRecordDMs: true,
  vipTrackVoice: true,
  vipStreamShots: true,
  vipSubscribeTyping: true,
  vipLastSeen: true,
  vipLastSeenMode: "offline",
  vipLastSeenDMs: true,
  vipLastSeenHeader: false,
  vipLastSeenMembers: false,
  platShow: true,
  platDMs: false,
  platMembers: false,
  platHeader: true,

  trackMyCalls: true,
  showSnipeButton: true,
  lurkIcon: "ghost",

  firstContactTrack: true,
  firstToast: false,
  firstDesktop: false,
  firstSound: false,

  mentionGhost: true,
  mentionReply: true,
  mentionReaction: true,
  mentionToast: false,
  mentionDesktop: false,
  mentionSound: false,
  keywords: "",
  keywordIgnoreMuted: true,
  keywordToast: false,
  keywordDesktop: false,
  keywordSound: false,

  focusMode: false,
  quietEnabled: false,
  quietFrom: "23:00",
  quietTo: "08:00",
  focusOnDnd: true,
  focusWhilePlaying: true,

  backupEnabled: true,
  backupDays: 7,
  backupKeep: 3,

  friendReqTrack: true,
  sentReqTrack: true,
  friendReqToast: false,
  friendReqDesktop: false,
  friendReqSound: false,

  toastsEnabled: true,

  language: "auto",

  changelogMode: "ask",

  friendsEnabled: false,
  friendsNewDays: 90,
  friendsBotDays: 30,
  spamHideBots: false,
  spamDeclined: false,
  discreet: false,
  discreetAuto: false,
  discreetKey: "Ctrl+Shift+L",
  showToolbarButton: true,
  showBadge: true,
};
let settingsCache = null;
const getSettings = () => (settingsCache ??= { ...DEFAULTS, ...(Data.load("settings") || {}) });
const setSetting = (id, value) => {
  settingsCache = { ...getSettings(), [id]: value };
  Data.save("settings", settingsCache);
  settingsBus.emit();
};

const LocaleStore = store("LocaleStore");
function lang() {
  const pref = getSettings().language;
  if (pref === "pt" || pref === "en") return pref;
  const loc = safe(() => LocaleStore?.locale) || safe(() => document.documentElement.lang) || "en";
  return /^pt/i.test(loc) ? "pt" : "en";
}

const L = (pt, en) => (lang() === "pt" ? pt : en);
const plural = (n, one, many) => (n === 1 ? one : many);
const dateLocale = () => L("pt-BR", "en-US");

function toast(text, opts = {}) {
  if (opts.type !== "error" && !getSettings().toastsEnabled) return;
  try { UI.showToast(text, opts); } catch {}
}

const cmpVer = (a, b) => {
  const pa = String(a).split(".").map(Number), pb = String(b).split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) { const d = (pa[i] || 0) - (pb[i] || 0); if (d) return d > 0 ? 1 : -1; }
  return 0;
};
const updater = { checking: false, lastCheck: 0, latest: null, error: null, notice: null };
const updateBus = { subs: new Set(), emit() { this.subs.forEach((f) => { try { f(); } catch {} }); }, sub(f) { this.subs.add(f); return () => this.subs.delete(f); } };
async function fetchText(url) {
  const net = safe(() => BdApi.Net?.fetch);
  const res = net ? await BdApi.Net.fetch(url) : await fetch(url, { cache: "no-store" });
  if (!res.ok && res.status) throw new Error(`HTTP ${res.status}`);
  return await res.text();
}
const b64bytes = (t) => Uint8Array.from(atob(String(t).trim()), (c) => c.charCodeAt(0));
async function verifySignature(code, sigText) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle || !sigText) return false;
  const sig = b64bytes(sigText);
  const data = new TextEncoder().encode(code);
  for (const k of UPDATE_KEYS) {
    try {
      const key = await subtle.importKey("spki", b64bytes(k), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
      if (await subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, sig, data)) return true;
    } catch {}
  }
  return false;
}
function pluginFilePath() {
  return Files.inPlugins(safe(() => BdApi.Plugins.get(PLUGIN)?.filename) || "Lurk.plugin.js");
}
function installUpdate(code) {
  return new Promise((resolve, reject) => {
    try {
      Files.write(pluginFilePath(), code).then(resolve, reject);
    } catch (e) { reject(e); }
  });
}

async function checkForUpdate(manual = false) {
  if (updater.checking) return;
  updater.checking = true; updater.error = null; updateBus.emit();
  try {
    const code = await fetchText(`${UPDATE_URL}?t=${Date.now()}`);
    const remote = code.match(/@version\s+([\d.]+)/)?.[1];
    if (!remote || !/@name\s+Lurk\b/.test(code) || !code.includes("module.exports") || code.length < 20000) throw new Error(L("arquivo inválido no GitHub", "invalid file on GitHub"));
    updater.latest = remote;
    updater.lastCheck = Date.now();
    if (cmpVer(remote, VERSION) <= 0) { if (manual) toast(L(`O Lurk ${VERSION} é a versão mais recente.`, `Lurk ${VERSION} is up to date.`), { type: "success" }); return; }
    const sigText = await fetchText(`${UPDATE_URL}.sig?t=${Date.now()}`);
    if (!(await verifySignature(code, sigText))) throw new Error(L("assinatura da atualização inválida, nada foi instalado", "update signature is invalid, nothing was installed"));
    const fromRelease = await fetchText(`${RELEASE_URL}/v${remote}/Lurk.plugin.js`).catch(() => null);
    await installUpdate(fromRelease && (await verifySignature(fromRelease, sigText)) ? fromRelease : code);
    if (manual) toast(L(`Atualizando pra o Lurk ${remote}…`, `Updating to Lurk ${remote}…`), { type: "success" });
  } catch (e) {
    updater.error = String(e?.message || e);
    if (manual) toast(L("Não foi possível procurar atualização. Confira sua internet e tente de novo em Ajustes › Atualizações.", "Couldn't check for updates. Check your internet and try again in Settings › Updates."), { type: "error" });
  } finally { updater.checking = false; updateBus.emit(); }
}
function changesSince(from) {
  return CHANGELOG.filter((c) => !from || cmpVer(c.version, from) > 0);
}
function showChangelog(from) {
  if (!changesSince(from).length) return;
  openApp([{ type: "changelog", from }]);
}
const CL_KINDS = [
  ["new", () => L("Novo", "New"), (n) => L(`${n} ${plural(n, "novidade", "novidades")}`, `${n} new`)],
  ["improved", () => L("Melhorado", "Improved"), (n) => L(`${n} ${plural(n, "melhoria", "melhorias")}`, `${n} ${plural(n, "improvement", "improvements")}`)],
  ["fixed", () => L("Corrigido", "Fixed"), (n) => L(`${n} ${plural(n, "correção", "correções")}`, `${n} ${plural(n, "fix", "fixes")}`)],
];
function ChangelogItem({ it }) {
  const [open, setOpen] = React.useState(false);
  const [k, icon, tp, dp, xp, te, de, xe] = it;
  return h("button", { className: `dmtt-cl-it is-${k} ${open ? "is-open" : ""}`, "aria-expanded": open, onClick: () => setOpen(!open) },
    h("span", { className: "dmtt-cl-ic" }, h(SIcon, { d: SI[icon] || SI.sparkle, size: 16 })),
    h("span", { className: "dmtt-cl-tx" },
      h("span", { className: "dmtt-cl-t1" }, L(tp, te)),
      h("span", { className: "dmtt-cl-t2" }, L(dp, de)),
      open ? h("span", { className: "dmtt-cl-x" }, L(xp, xe)) : null),
    h("span", { className: "dmtt-cl-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })));
}
function ChangelogScreen({ from }) {
  const nav = useNav();
  const list = changesSince(from);
  if (!list.length) return h(Empty, { icon: "sparkle", title: L("Nada de novo", "Nothing new") });
  const items = list.flatMap((c) => c.items);
  const groups = CL_KINDS.map(([k, title, count]) => ({ k, title, count, items: items.filter((i) => i[0] === k) })).filter((g) => g.items.length);
  const vs = list.map((c) => c.version);
  const ver = vs.length > 1 ? L(`Versões ${vs[vs.length - 1]} a ${vs[0]}`, `Versions ${vs[vs.length - 1]} to ${vs[0]}`) : `${L("Versão", "Version")} ${vs[0]}`;
  return h("div", { className: "dmtt-cl" },
    h("div", { className: "dmtt-cl-hd" },
      h("span", { className: "dmtt-cl-logo" }, h(SIcon, { d: LURK_ICON(), size: 20 })),
      h("span", null, h("span", { className: "dmtt-cl-title" }, L("Novidades do Lurk", "What's new in Lurk")), h("span", { className: "dmtt-cl-ver" }, ver))),
    h("div", { className: "dmtt-cl-sum" }, groups.map((g) => h("span", { key: g.k, className: `dmtt-cl-pill is-${g.k}` }, g.count(g.items.length)))),
    groups.map((g) => h("div", { key: g.k, className: "dmtt-cl-sec" },
      h("div", { className: `dmtt-cl-sh is-${g.k}` }, g.title()),
      g.items.map((it, i) => h(ChangelogItem, { key: i, it })))),
    h("div", { className: "dmtt-cl-ft" }, h("button", { className: "dmtt-cl-ok", onClick: () => (nav.stack.length > 1 ? nav.pop() : closeApp()) }, L("Entendi", "Got it"))));
}

function afterUpdateCheck() {
  const last = Data.load("lastVersion");
  Data.save("lastVersion", VERSION);
  if (!last || cmpVer(VERSION, last) <= 0 || !changesSince(last).length) return;
  const mode = getSettings().changelogMode;
  if (mode === "always") return later(() => showChangelog(last), 1500);
  if (mode === "never") return toast(L(`Lurk atualizado pra ${VERSION}`, `Lurk updated to ${VERSION}`), { type: "success" });
  const close = safe(() => UI.showNotice(L(`O Lurk foi atualizado pra ${VERSION}.`, `Lurk was updated to ${VERSION}.`), { type: "success", timeout: 0, buttons: [
    { label: L("Ver novidades", "See what's new"), onClick: () => { safe(() => close?.()); showChangelog(last); } },
  ] }));
  if (!close) toast(L(`Lurk atualizado pra ${VERSION}`, `Lurk updated to ${VERSION}`), { type: "success" });
}

function createBus(before) {
  const listeners = new Set();
  return {
    sub(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    emit() { before?.(); listeners.forEach((fn) => { try { fn(); } catch (e) { Logger.error(e); } }); },
  };
}
const Scheduler = (() => {
  const tasks = new Map();
  let timer = null;
  const run = (name, fn) => {
    try {
      const r = fn();
      if (r && typeof r.catch === "function") r.catch((e) => { if (!e?.status) recordError(`task ${name}`, e); });
    } catch (e) { recordError(`task ${name}`, e); }
  };
  const tick = () => {
    if (!sameAccount()) return;
    const now = Date.now();
    for (const t of [...tasks.values()]) {
      if (now < t.next) continue;
      if (t.every) t.next = now + t.every; else tasks.delete(t.name);
      run(t.name, t.fn);
    }
  };
  return {
    every(name, ms, fn, delay = ms) { tasks.set(name, { name, every: ms, fn, next: Date.now() + delay }); },
    once(name, delay, fn) { tasks.set(name, { name, every: 0, fn, next: Date.now() + delay }); },
    cancel(name) { tasks.delete(name); },
    start() { if (!timer) timer = setInterval(tick, 1000); },
    stop() { clearInterval(timer); timer = null; tasks.clear(); },
  };
})();
const lateTimers = new Set();
function later(fn, ms) {
  const t = setTimeout(() => { lateTimers.delete(t); if (!sealed) safe(fn)?.catch?.(() => {}); }, ms);
  lateTimers.add(t);
  return t;
}
function clearLater() { for (const t of lateTimers) clearTimeout(t); lateTimers.clear(); }
const liveBus = createBus();
const historyBus = createBus();
const settingsBus = createBus(() => { reqMemo = null; });
const vipBus = createBus();
const reqBus = createBus();
const mentionBus = createBus();
const backupBus = createBus();
function useBus(...buses) {
  const [, force] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => { const offs = buses.map((b) => b.sub(force)); return () => offs.forEach((o) => o()); }, []);
}
function useTicker(ms) {
  const [, force] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => { const t = setInterval(force, ms); return () => clearInterval(t); }, []);
}

let account = null;
const realId = () => UserStore?.getCurrentUser?.()?.id || null;
const myId = () => account || realId() || "unknown";
const sameAccount = () => !!account && realId() === account;
const k = (name) => `${name}_${myId()}`;

const attemptOf = (r) => ({ startedAt: r.startedAt, lastTypingAt: r.lastTypingAt, signals: r.signals || 1, presence: r.presence || null, presenceEnd: null });

function migrate(list) {
  if (list.every((r) => r.v === 2)) return { list, changed: false };
  const win = (Number(getSettings().mergeWindow) || 0) * 1000;
  const asc = list
    .map((r) => (r.v === 2 ? { ...r, attempts: [...r.attempts] } : { ...r, v: 2, attempts: [attemptOf(r)] }))
    .sort((a, b) => a.startedAt - b.startedAt);
  const out = [];
  const lastByPair = new Map();
  for (const r of asc) {
    const pair = `${r.channelId}:${r.userId}`;
    const prev = lastByPair.get(pair);
    if (prev && prev.status === "not_sent" && win > 0 && r.startedAt - prev.lastTypingAt <= win) {
      prev.attempts.push(...r.attempts);
      prev.lastTypingAt = Math.max(prev.lastTypingAt, r.lastTypingAt);
      prev.signals = (prev.signals || 0) + (r.signals || 0);
      if (r.status === "sent_later") { prev.status = r.status; prev.sentLaterAt = r.sentLaterAt; }
    } else {
      out.push(r);
      lastByPair.set(pair, r);
    }
  }
  return { list: out.sort((a, b) => b.lastTypingAt - a.lastTypingAt), changed: true };
}

let historyCache = null;
let historyOwner = null;
function getHistory() {
  if (!historyCache || historyOwner !== myId()) {
    historyOwner = myId();
    const { list, changed } = migrate(Data.load(k("history")) || []);
    historyCache = list;
    if (changed) Data.save(k("history"), list);
  }
  return historyCache;
}
function saveHistory(list) {
  historyCache = list;
  Data.save(k("history"), list);
  historyBus.emit();
  updateBadge();
}
const trim = (list) => list.slice(0, Math.max(50, Number(getSettings().maxEntries) || DEFAULTS.maxEntries));
function updateRecord(id, patch) { saveHistory(getHistory().map((r) => (r.id === id ? { ...r, ...patch } : r))); }
function deleteRecords(predicate) { saveHistory(getHistory().filter((r) => !predicate(r))); }

const getIgnored = () => { const ig = Data.load(k("ignored")) || {}; return { users: ig.users || {}, channels: ig.channels || {}, guilds: ig.guilds || {} }; };
const isIgnoredUser = (id) => !!getIgnored().users[id];
const isIgnoredChannel = (id) => !!getIgnored().channels[id];
const isIgnoredGuild = (id) => !!id && !!getIgnored().guilds[id];
function isIgnoredPlace(channelId, guildId) {
  if (!channelId && !guildId) return false;
  const ig = getIgnored();
  if (channelId && ig.channels[channelId]) return true;
  const ch = channelId ? safe(() => ChannelStore?.getChannel?.(channelId)) : null;
  const gid = guildId || ch?.guild_id || null;
  if (gid && ig.guilds[gid]) return true;
  let parent = ch?.parent_id || ch?.parentId || null;
  for (let i = 0; parent && i < 2; i++) {
    if (ig.channels[parent]) return true;
    const pc = safe(() => ChannelStore?.getChannel?.(parent));
    parent = pc?.parent_id || pc?.parentId || null;
  }
  return false;
}
function toggleIgnore(type, id, label) {
  const ig = getIgnored();
  if (ig[type][id]) delete ig[type][id];
  else ig[type][id] = { label: label || id, at: Date.now() };
  Data.save(k("ignored"), ig);
  if (ig[type][id]) {
    for (const [key, s] of sessions) {
      if ((type === "users" && s.userId === id) || (type !== "users" && isIgnoredPlace(s.channelId))) endSession(key, false, "ignored");
    }
    if (type !== "users") {
      for (const [uid, v] of [...vipVoice]) if (isIgnoredPlace(v.channelId, v.guildId)) safe(() => closeVoice(uid));
      if (myCall.sess && isIgnoredPlace(myCall.sess.channelId, myCall.sess.guildId)) safe(() => endMyCall());
      if (type === "guilds") scheduleSubscribe();
    }
  }
  historyBus.emit();
  vipBus.emit();
}

const seenBus = createBus();
const SEEN_LEGACY = { "vipHist:messages": "deletedSeen", "vipHist:profile": "profileSeen" };
let seenMapCache = null;
const getSeenMap = () => (seenMapCache ??= Data.load(k("seenMap")) || {});
function seenBaseline() {
  let b = Data.load(k("seenBaseline"));
  if (!b) { b = Date.now(); Data.save(k("seenBaseline"), b); }
  return b;
}
function seenOf(key) {
  const m = getSeenMap();
  if (m[key] != null) return m[key];
  const leg = SEEN_LEGACY[key] && Data.load(k(SEEN_LEGACY[key]));
  return leg || seenBaseline();
}
function markSeenKeys(keys) {
  if (!keys?.length) return;
  const m = getSeenMap();
  const now = Date.now();
  for (const key of keys) m[key] = now;
  Data.save(k("seenMap"), m);
  seenBus.emit();
  safe(() => updateBadge());
  safe(() => updateSnipeBadge());
  safe(() => updateFriendsBadge());
}
let seenSnapMap = null;
function seenSnap(key) {
  if (!seenSnapMap) return seenOf(key);
  if (!(key in seenSnapMap)) seenSnapMap[key] = seenOf(key);
  return seenSnapMap[key];
}
const resetSeenSnap = () => { seenSnapMap = {}; };
function useTabSeen(tabs, active) {
  const [opened, setOpened] = React.useState(() => new Set());
  React.useEffect(() => {
    const t = tabs[active];
    if (t) markSeenKeys(t.keys);
    setOpened((o) => (o.has(active) ? o : new Set([...o, active])));
  }, [active]);
  return (tab) => (opened.has(tab) || !tabs[tab]?.count ? 0 : tabs[tab].count());
}
function Flash({ isNew, children }) {
  const on = useFlash(isNew);
  if (!isNew) return children;
  return h("div", { className: `dmtt-flashwrap ${on ? "is-flash" : ""}` }, h("span", { className: "dmtt-flashdot", title: L("Novo", "New") }), children);
}
const MENTION_TYPES = ["ghost", "reply", "keyword", "reaction"];

const VIP_DEFAULT = { notifyOnline: true, notifyTyping: true, notifyInvisible: true, notifyVoice: true, notifyMessage: false, notifyUnusual: false, notifyLong: false, notifyServers: false, notifyReactRemove: false };
const vipAlertList = () => [["notifyOnline", L("Ficar online", "They come online")], ["notifyTyping", L("Começar a digitar", "They start typing")], ["notifyInvisible", L("For visto invisível", "They're seen invisible")], ["notifyVoice", L("Entrar em call", "They join a call")], ["notifyMessage", L("Mandar mensagem num servidor", "They send a message in a server")], ["notifyServers", L("Entrar ou sair de um servidor em comum", "They join or leave a shared server")], ["notifyReactRemove", L("Tirar uma reação", "They remove a reaction")], ["notifyUnusual", L("Ficar online em hora incomum", "They come online at an unusual time")], ["notifyLong", L("Ficar online bem mais que o normal", "They stay online far longer than usual")]];
function vipPreset() {
  const p = getSettings().vipPreset || {};
  return Object.fromEntries(vipAlertList().map(([f]) => [f, typeof p[f] === "boolean" ? p[f] : VIP_DEFAULT[f]]));
}
const getVipList = () => Data.load(k("vip")) || {};
const isVip = (id) => !!getVipList()[id];
const vipFlag = (id, field) => { const e = getVipList()[id]; return !!e && (e[field] ?? VIP_DEFAULT[field]); };
function setVip(id, value) {
  const list = getVipList();
  if (value === null) delete list[id];
  else {
    const rem = getRemovedVips()[id];
    const base = list[id] || rem?.entry || null;
    list[id] = { ...VIP_DEFAULT, ...(base ? {} : vipPreset()), ...(base || {}), ...value };
    if (rem) { const r = getRemovedVips(); delete r[id]; Data.save(k("vipRemoved"), r); }
  }
  Data.save(k("vip"), list);
  if (value !== null) {
    if (!presenceCache.has(id)) presenceCache.set(id, rawPresence(id));
    if (!vipVoice.has(id)) safe(() => initVoiceFor(id));
    scheduleSubscribe();
  } else {
    presenceCache.delete(id);
    safe(() => closeVoice(id));
  }
  vipBus.emit();
}
const getRemovedVips = () => Data.load(k("vipRemoved")) || {};
const isRemovedVip = (id) => !!getRemovedVips()[id];
const removedDays = () => Math.max(1, Number(getSettings().vipRemovedDays) || 7);
function removeVip(id, purge) {
  const entry = getVipList()[id];
  if (!entry) return;
  const name = nameOf(id, entry);
  if (purge) {
    setVip(id, null);
    purgeVipData(id);
    toast(L(`${name} saiu da Lista VIP e o histórico foi apagado`, `${name} was removed and their history deleted`), { type: "success" });
    return;
  }
  const r = getRemovedVips();
  r[id] = { at: Date.now(), entry };
  Data.save(k("vipRemoved"), r);
  setVip(id, null);
  const days = removedDays();
  const text = L(`${name} saiu da Lista VIP. O histórico fica guardado por ${days} ${plural(days, "dia", "dias")}.`, `${name} was removed from your VIP list. Their history is kept for ${days} ${plural(days, "day", "days")}.`);
  let close = null;
  close = safe(() => UI.showNotice(text, { type: "info", timeout: 10000, buttons: [{ label: L("Desfazer", "Undo"), onClick: () => { safe(() => close?.()); restoreVip(id); } }] }));
  if (!close) toast(text, { type: "info" });
}
function restoreVip(id) {
  const rem = getRemovedVips()[id];
  if (!rem || isVip(id)) return;
  setVip(id, {});
  toast(L(`${nameOf(id, rem.entry)} voltou pra Lista VIP com todo o histórico`, `${nameOf(id, rem.entry)} is back on your VIP list with their full history`), { type: "success" });
}
function purgeVipData(uid) {
  safe(() => deleteVipData(uid));
  for (const key of ["vipNotes", "vipDates", "vipIdentity", "vipGuilds", "profileWatchSnap"]) {
    const o = Data.load(k(key));
    if (o && typeof o === "object" && uid in o) { delete o[uid]; Data.save(k(key), o); }
  }
  safe(() => { const u = unusualState(); if (u[uid]) { delete u[uid]; Data.save(k("vipUnusual"), u); } });
  safe(() => { const rp = getReplies(); if (rp[uid]) { delete rp[uid]; flushReplies(); } });
  safe(() => { const f = getFreq(); const x = getFreqX(); delete f[uid]; delete x.dev[uid]; freqDirty = true; flushFreq(); });
  safe(() => { const log = getProfileLog(); const keep = log.filter((e) => e.userId !== uid); if (keep.length !== log.length) { Data.save(k("vipProfileLog"), keep); profileBus.emit(); } });
  safe(() => { if (getProfileWatch() === uid) setProfileWatch(null); });
  safe(() => { const rl = getVipReactions(); const keep = rl.filter((x) => x.userId !== uid); if (keep.length !== rl.length) { reactCache = keep; Data.save(k("vipReactions"), keep); reactBus.emit(); } });
  const r = getRemovedVips();
  if (r[uid]) { delete r[uid]; Data.save(k("vipRemoved"), r); }
  vipBus.emit();
}
function absorbUnknown() {
  const lost = Data.load("profileMedia_unknown");
  if (lost && typeof lost === "object") {
    const pm = getProfileMedia();
    let changed = false;
    for (const uid of Object.keys(lost)) {
      if (!isVip(uid)) continue;
      for (const field of Object.keys(lost[uid] || {})) {
        const from = Array.isArray(lost[uid][field]?.list) ? lost[uid][field].list : [];
        const st = profileState(pm, uid, field);
        for (const e of from) if (e?.hash && !st.list.some((x) => x.hash === e.hash)) { st.list.push(e); changed = true; }
        st.list.sort((a, b) => (b.at || 0) - (a.at || 0));
      }
      delete lost[uid];
      changed = true;
    }
    if (changed) Data.save(k("profileMedia"), pm);
    if (Object.keys(lost).length) Data.save("profileMedia_unknown", lost); else Data.delete("profileMedia_unknown");
  }
  for (const base of ["friendSnapshot", "seenBaseline", "nameFlickerClean1", "staleFlipClean1", "uptime", "vipGuilds", "csFlickerClean2"]) if (Data.load(`${base}_unknown`) !== undefined) Data.delete(`${base}_unknown`);
}
function migrateOrphanVips() {
  if (Data.load(k("vipOrphansDone"))) return;
  const me = myId();
  if (!me || me === "unknown") return;
  const ids = new Set();
  const folderName = {};
  const d = loadVip();
  for (const x of [...d.events, ...d.messages, ...(d.voice || [])]) if (x?.userId) ids.add(x.userId);
  for (const o of [getNotes(), getDates(), getReplies(), getProfileMedia()]) Object.keys(o || {}).forEach((id) => ids.add(id));
  for (const e of getProfileLog()) if (e?.userId) ids.add(e.userId);
  safe(() => { const root = mediaRoot(); if (Files.exists(root)) for (const n of Files.list(root)) { const m = n.match(/^(.*) \((\d{17,20})\)$/); if (m) { ids.add(m[2]); folderName[m[2]] = m[1]; } } });
  const list = getVipList();
  const r = getRemovedVips();
  const snap = getIdentitySnap();
  let added = 0;
  for (const id of ids) {
    if (!/^\d{17,20}$/.test(id) || id === me || list[id] || r[id]) continue;
    const u = UserStore?.getUser?.(id);
    const label = u?.globalName || u?.username || snap[id]?.globalName || snap[id]?.username || folderName[id] || id;
    r[id] = { at: Date.now(), entry: { label } };
    added++;
  }
  if (added) Data.save(k("vipRemoved"), r);
  Data.save(k("vipOrphansDone"), Date.now());
  if (added) vipBus.emit();
}
function purgeExpiredVips() {
  const limit = removedDays() * DAY;
  for (const [id, r] of Object.entries(getRemovedVips())) if (!isVip(id) && Date.now() - (r.at || 0) >= limit) purgeVipData(id);
}
function toggleVip(id, label) {
  if (isVip(id)) removeVip(id, false);
  else if (isRemovedVip(id)) restoreVip(id);
  else {
    setVip(id, { addedAt: Date.now(), label: label || id });
    toast(L(`${label || "Pessoa"} adicionada à Lista VIP`, `${label || "User"} added to your VIP list`), { type: "success" });
  }
}

const VIP_FILE = "LurkVIP";
const VIP_FILES = { events: "LurkVIPStatus", messages: "LurkVIPMessages", voice: "LurkVIPCalls", acts: "LurkVIPActivity" };
const VIP_PARTS = ["events", "messages", "voice", "acts"];
const vipData = { owner: null, events: [], messages: [], voice: [], acts: [], timer: null, dirty: new Set() };
const limitOf = (id, min) => Math.max(min, Number(getSettings()[id]) || DEFAULTS[id]);
function loadVip() {
  if (vipData.owner === myId()) return vipData;
  flushVip();
  const me = myId();
  vipData.owner = me;
  const migrated = [];
  for (const part of VIP_PARTS) {
    let list = safe(() => RawData.load(VIP_FILES[part], `${part}_${me}`));
    if (!list) {
      const legacy = safe(() => RawData.load(VIP_FILE, `${part}_${me}`));
      if (legacy) { list = legacy; vipData.dirty.add(part); migrated.push(part); }
    }
    vipData[part] = list || [];
  }
  if (migrated.length) {
    flushVip();
    for (const part of migrated) if (!vipData.dirty.has(part)) safe(() => RawData.delete(VIP_FILE, `${part}_${me}`));
  }
  return vipData;
}
function flushVip() {
  clearTimeout(vipData.timer);
  vipData.timer = null;
  if (!vipData.dirty.size || !vipData.owner) return;
  for (const part of [...vipData.dirty]) {
    try { RawData.save(VIP_FILES[part], `${part}_${vipData.owner}`, vipData[part]); vipData.dirty.delete(part); } catch (e) { Logger.error("VIP save", e); }
  }
}
function saveVipSoon(...parts) {
  (parts.length ? parts : VIP_PARTS).forEach((x) => vipData.dirty.add(x));
  if (!vipData.timer) vipData.timer = setTimeout(flushVip, 8000);
  vipBus.emit();
  safe(() => updateSnipeBadge());
}
function addVipEvent(ev) {
  const d = loadVip();
  d.events = [ev, ...d.events].slice(0, limitOf("vipMaxEvents", 100));
  saveVipSoon("events");
}
function deleteVipData(userId) {
  const d = loadVip();
  d.events = d.events.filter((e) => e.userId !== userId);
  d.messages = d.messages.filter((m) => m.userId !== userId);
  d.voice = d.voice.filter((v) => v.userId !== userId);
  d.acts = (d.acts || []).filter((a) => a.userId !== userId);
  saveVipSoon();
  safe(() => deleteUserMedia(userId));
}

const MEDIA_DIR = `LurkMedia${SUFFIX}`;
const mediaBus = createBus();
const mediaRoot = () => Files.inPlugins(MEDIA_DIR);
const cleanName = (s, max = 40) => String(s || "").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "").replace(/\s+/g, " ").trim().replace(/[. ]+$/, "").slice(0, max);
const userDirName = (uid) => `${cleanName(nameOf(uid, getVipList()[uid] || {})) || "user"} (${uid})`;
const PROFILE_FILE = /^(avatar|banner)_(current|old)\./;
function findUserDir(uid, create) {
  const root = mediaRoot();
  if (!Files.exists(root)) { if (!create) return null; Files.mkdir(root); }
  const want = userDirName(uid);
  const found = Files.list(root).find((n) => n.endsWith(`(${uid})`));
  if (found) {
    if (found === want) return Files.join(root, found);
    try { Files.move(Files.join(root, found), Files.join(root, want)); return Files.join(root, want); } catch { return Files.join(root, found); }
  }
  if (!create) return null;
  return Files.mkdir(Files.join(root, want));
}
function mediaFilePath(uid, file) {
  if (!uid || !file) return null;
  const dir = safe(() => findUserDir(uid, false));
  if (!dir) return null;
  const full = Files.join(dir, file);
  return Files.exists(full) ? full : null;
}
function deleteUserMedia(uid) {
  const dir = findUserDir(uid, false);
  if (dir) Files.remove(dir);
  const pm = getProfileMedia();
  if (pm[uid]) { delete pm[uid]; Data.save(k("profileMedia"), pm); }
  const ss = getStreamShots();
  if (ss[uid]) { delete ss[uid]; Data.save(k("streamShots"), ss); }
  mediaBus.emit();
}
const extOf = (name) => (String(name || "").match(/\.([a-z0-9]{1,5})(?:$|\?)/i)?.[1] || "").toLowerCase();
const VIDEO_EXT = ["mp4", "mov", "webm", "m4v", "mkv"];
const IMAGE_EXT = ["png", "jpg", "jpeg", "gif", "webp", "bmp", "avif"];
function mediaKind(a) {
  const t = String(a?.type || "");
  const e = extOf(a?.name) || extOf(a?.url);
  if (t.startsWith("video/") || VIDEO_EXT.includes(e)) return "video";
  if (t.startsWith("image/") || IMAGE_EXT.includes(e)) return "image";
  return "file";
}
async function fetchBytes(url, maxBytes) {
  const net = safe(() => BdApi.Net?.fetch);
  const res = net ? await BdApi.Net.fetch(url) : await fetch(url);
  if (!res || (res.ok === false) || (res.status && res.status >= 400)) throw new Error(`HTTP ${res?.status}`);
  const len = Number(safe(() => res.headers?.get?.("content-length"))) || 0;
  if (maxBytes && len > maxBytes) throw new Error("too big");
  const ab = await res.arrayBuffer();
  if (maxBytes && ab.byteLength > maxBytes) throw new Error("too big");
  return new Uint8Array(ab);
}
const mediaQueue = [];
let mediaBusy = 0;
function queueMedia(job) {
  if (!getSettings().mediaSave) return;
  mediaQueue.push(job);
  pumpMedia();
}
function pumpMedia() {
  while (mediaBusy < 2 && mediaQueue.length) {
    const job = mediaQueue.shift();
    mediaBusy++;
    Promise.resolve().then(job).catch(() => {}).finally(() => { mediaBusy--; pumpMedia(); });
  }
}
const maxFileBytes = () => Math.max(1, Number(getSettings().mediaMaxFileMB) || 50) * 1048576;
function mediaFromMessage(msg) {
  const out = (msg.attachments || []).map((a) => ({ name: a.filename || a.name || null, url: a.url || null, proxy: a.proxy_url || a.proxyURL || null, type: a.content_type || a.contentType || null, size: Number(a.size) || null }));
  for (const e of msg.embeds || []) {
    const t = e?.type;
    if (t === "gifv" && (e.video?.proxy_url || e.video?.url || e.video?.proxyURL)) out.push({ name: `${cleanName(e.provider?.name || "gif") || "gif"}.mp4`, url: e.video.proxy_url || e.video.proxyURL || e.video.url, type: "video/mp4", size: null, embed: e.url || null });
    else if (t === "image" && (e.thumbnail?.proxy_url || e.thumbnail?.proxyURL || e.thumbnail?.url || e.image?.url)) { const u = e.thumbnail?.proxy_url || e.thumbnail?.proxyURL || e.thumbnail?.url || e.image?.proxy_url || e.image?.proxyURL || e.image?.url; out.push({ name: `image.${extOf(u) || "png"}`, url: u, type: null, size: null, embed: e.url || null }); }
  }
  return out;
}
function queueMessageMedia(m) {
  if (!m?.attachments?.length || !getSettings().mediaSave) return;
  m.attachments.forEach((a, i) => {
    if (a.local || a.skipped || !(a.url || a.proxy)) return;
    if (a.size && a.size > maxFileBytes()) { a.skipped = "size"; return; }
    queueMedia(async () => {
      const file = `${m.id}_${i}_${cleanName(a.name, 60) || `file.${extOf(a.url) || "bin"}`}`;
      const dir = findUserDir(m.userId, true);
      const full = Files.join(dir, file);
      if (!Files.exists(full)) {
        let bytes = null;
        for (const u of [a.url, a.proxy].filter(Boolean)) { try { bytes = await fetchBytes(u, maxFileBytes()); break; } catch (e) { if (String(e?.message) === "too big") { a.skipped = "size"; saveVipSoon("messages"); return; } } }
        if (!bytes) return;
        await Files.write(full, bytes);
      }
      a.local = file;
      saveVipSoon("messages");
      mediaBus.emit();
      scheduleMediaLimit();
    });
  });
}
let mediaLimitTimer = null;
function scheduleMediaLimit() { clearTimeout(mediaLimitTimer); mediaLimitTimer = setTimeout(() => { safe(() => enforceMediaLimit()); safe(() => enforceProfileLimit()); }, 5000); }
function scanMedia() {
  const root = mediaRoot();
  const files = [];
  for (const dir of Files.list(root)) {
    const full = Files.join(root, dir);
    if (!Files.stat(full)?.dir) continue;
    for (const f of Files.list(full)) {
      const st = Files.stat(Files.join(full, f));
      if (st?.file) files.push({ path: Files.join(full, f), size: st.size, at: st.at, profile: PROFILE_FILE.test(f) });
    }
    const streams = Files.join(full, STREAM_SUB);
    for (const s of Files.stat(streams)?.dir ? Files.list(streams) : []) {
      const sdir = Files.join(streams, s);
      for (const f of Files.stat(sdir)?.dir ? Files.list(sdir) : []) {
        const st = Files.stat(Files.join(sdir, f));
        if (st?.file) files.push({ path: Files.join(sdir, f), size: st.size, at: st.at, profile: false, folder: sdir });
      }
    }
  }
  return files;
}
function enforceMediaLimit() {
  const max = Math.max(50, Number(getSettings().mediaMaxTotalMB) || 2048) * 1048576;
  const files = scanMedia().filter((f) => !f.profile).sort((a, b) => a.at - b.at);
  let total = files.reduce((n, f) => n + f.size, 0);
  let removed = 0;
  for (const f of files) {
    if (total <= max) break;
    try { Files.remove(f.path); total -= f.size; removed++; if (f.folder && !Files.list(f.folder).length) Files.remove(f.folder); } catch {}
  }
  if (!removed) return;
  const shots = getStreamShots();
  for (const uid of Object.keys(shots)) { shots[uid] = (shots[uid] || []).filter((x) => mediaFilePath(uid, x.file)); if (!shots[uid].length) delete shots[uid]; }
  Data.save(k("streamShots"), shots);
  mediaBus.emit();
}
const mediaUsage = () => scanMedia().reduce((n, f) => n + f.size, 0) + scanProfileMedia().reduce((n, f) => n + f.size, 0);
const getProfileMedia = () => Data.load(k("profileMedia")) || {};
const PROFILE_CDN = { avatar: "avatars", banner: "banners" };
const profileCdn = (uid, field, hash, size) => `https://cdn.discordapp.com/${PROFILE_CDN[field]}/${uid}/${hash}.${String(hash).startsWith("a_") ? "gif" : "png"}?size=${size}`;
const PROFILE_SUB = "Perfil";
const fileStamp = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}-${pad(d.getMinutes())}`; };
const profileExt = (h) => (String(h).startsWith("a_") ? "gif" : "png");
function currentProfileHash(uid, field) {
  if (field === "avatar") return getIdentitySnap()[uid]?.avatar ?? identityOf(uid)?.avatar ?? null;
  return getWatchSnap()[uid]?.banner ?? null;
}
function profileState(pm, uid, field) {
  const st = (pm[uid] ||= {})[field] ||= {};
  if (!Array.isArray(st.list)) {
    st.list = [];
    for (const old of [st.cur, st.old]) if (old?.hash && old.file) st.list.push({ hash: old.hash, file: old.file, at: 0 });
    delete st.cur; delete st.old;
  }
  return st;
}
function migrateProfileFiles(uid, field, st, dir) {
  for (const e of st.list) {
    if (!e.file || e.file.startsWith(`${PROFILE_SUB}/`)) continue;
    const from = Files.join(dir, e.file);
    if (!Files.exists(from)) { e.file = null; continue; }
    const at = e.at || Files.stat(from)?.at || Date.now();
    const name = uniqueProfileName(dir, field, at, profileExt(e.hash));
    try { Files.move(from, Files.join(dir, name)); e.file = name; e.at = at; } catch {}
  }
  st.list = st.list.filter((e) => e.file);
}
function uniqueProfileName(dir, field, at, ext) {
  const pdir = Files.mkdir(Files.join(dir, PROFILE_SUB));
  const base = `${field} ${fileStamp(at)}`;
  let name = `${base}.${ext}`;
  for (let i = 2; Files.exists(Files.join(pdir, name)); i++) name = `${base} (${i}).${ext}`;
  return `${PROFILE_SUB}/${name}`;
}
function syncProfileMedia(uid, field, hash, prevHash) {
  if (!getSettings().mediaSave || !uid || !PROFILE_CDN[field]) return;
  const known = getProfileMedia()[uid]?.[field];
  const has = (h) => !h || (Array.isArray(known?.list) && known.list.some((e) => e.hash === h && mediaFilePath(uid, e.file)));
  if (has(hash) && (!prevHash || prevHash === hash || has(prevHash))) return;
  queueMedia(async () => {
    const pm = getProfileMedia();
    const st = profileState(pm, uid, field);
    const dir = findUserDir(uid, true);
    migrateProfileFiles(uid, field, st, dir);
    const exists = (h) => st.list.some((e) => e.hash === h && Files.exists(Files.join(dir, e.file)));
    const grab = async (h, at) => {
      const name = uniqueProfileName(dir, field, at, profileExt(h));
      await Files.write(Files.join(dir, name), await fetchBytes(profileCdn(uid, field, h, field === "banner" ? 1024 : 512), maxFileBytes()));
      st.list = st.list.filter((e) => e.hash !== h);
      st.list.push({ hash: h, file: name, at });
    };
    const now = Date.now();
    if (prevHash && prevHash !== hash && !exists(prevHash)) try { await grab(prevHash, now - 60000); } catch {}
    if (hash && !exists(hash)) try { await grab(hash, now); } catch {}
    st.list.sort((a, b) => b.at - a.at);
    Data.save(k("profileMedia"), pm);
    mediaBus.emit();
    scheduleMediaLimit();
  });
}
function migrateAllProfileMedia() {
  const pm = getProfileMedia();
  let changed = false;
  for (const uid of Object.keys(pm)) {
    for (const field of Object.keys(pm[uid] || {})) {
      const raw = pm[uid][field];
      if (Array.isArray(raw?.list) && raw.list.every((e) => e.file?.startsWith(`${PROFILE_SUB}/`))) continue;
      const dir = safe(() => findUserDir(uid, false));
      const st = profileState(pm, uid, field);
      if (dir) migrateProfileFiles(uid, field, st, dir);
      changed = true;
    }
  }
  if (changed) { Data.save(k("profileMedia"), pm); mediaBus.emit(); }
}
function scanProfileMedia() {
  const root = mediaRoot();
  const files = [];
  for (const dir of Files.list(root)) {
    const pdir = Files.join(root, dir, PROFILE_SUB);
    if (!Files.stat(pdir)?.dir) continue;
    const uid = dir.match(/\((\d+|[^()]+)\)$/)?.[1] || null;
    for (const f of Files.list(pdir)) {
      const st = Files.stat(Files.join(pdir, f));
      if (st?.file) files.push({ uid, rel: `${PROFILE_SUB}/${f}`, path: Files.join(pdir, f), size: st.size, at: st.at });
    }
  }
  return files;
}
function enforceProfileLimit() {
  const max = Math.max(50, Number(getSettings().mediaMaxProfileMB) || 500) * 1048576;
  const pm = getProfileMedia();
  const keep = new Set();
  const atOf = new Map();
  for (const uid of Object.keys(pm)) for (const field of Object.keys(pm[uid] || {})) {
    const list = Array.isArray(pm[uid][field]?.list) ? pm[uid][field].list : [];
    const cur = currentProfileHash(uid, field);
    const curEntry = list.find((e) => e.hash === cur) || list[0];
    if (curEntry?.file) keep.add(`${uid}|${curEntry.file}`);
    for (const e of list) if (e.file) atOf.set(`${uid}|${e.file}`, e.at);
  }
  const files = scanProfileMedia().map((f) => ({ ...f, at: atOf.get(`${f.uid}|${f.rel}`) || f.at }));
  let total = files.reduce((n, f) => n + f.size, 0);
  let removed = 0;
  for (const f of files.filter((x) => !keep.has(`${x.uid}|${x.rel}`)).sort((a, b) => a.at - b.at)) {
    if (total <= max) break;
    try { Files.remove(f.path); total -= f.size; removed++; } catch {}
  }
  if (removed) {
    for (const uid of Object.keys(pm)) for (const field of Object.keys(pm[uid] || {})) {
      const st = pm[uid][field];
      if (Array.isArray(st?.list)) st.list = st.list.filter((e) => mediaFilePath(uid, e.file));
    }
    Data.save(k("profileMedia"), pm);
    mediaBus.emit();
  }
}
function profileMediaFile(uid, field, hash) {
  if (!hash) return null;
  const st = getProfileMedia()[uid]?.[field];
  const list = Array.isArray(st?.list) ? st.list : [st?.cur, st?.old].filter(Boolean);
  const hit = list.find((x) => x?.hash === hash);
  return hit ? mediaFilePath(uid, hit.file) : null;
}
const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", bmp: "image/bmp", avif: "image/avif", mp4: "video/mp4", mov: "video/quicktime", webm: "video/webm", m4v: "video/mp4", mkv: "video/x-matroska" };
function useLocalUrl(full, active = true) {
  const [url, setUrl] = React.useState(null);
  const held = React.useRef(null);
  const swap = (next) => { const old = held.current; held.current = next || null; setUrl(next); if (old && old !== next) URL.revokeObjectURL(old); };
  React.useEffect(() => {
    if (!full || !active) { if (held.current) swap(null); return undefined; }
    let alive = true;
    Files.read(full).then((buf) => {
      if (alive) swap(URL.createObjectURL(new Blob([buf], { type: MIME[extOf(full)] || "application/octet-stream" })));
    }, () => { if (alive) swap(false); });
    return () => { alive = false; };
  }, [full, active]);
  React.useEffect(() => () => { if (held.current) URL.revokeObjectURL(held.current); held.current = null; }, []);
  return url;
}
function useVisible() {
  const ref = React.useRef(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    if (typeof IntersectionObserver !== "function") { setSeen(true); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setSeen(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}
async function imageBytesOf(src) {
  if (/^(blob|data):/.test(src)) return new Uint8Array(await (await fetch(src)).arrayBuffer());
  return fetchBytes(src, 40 * 1048576);
}
async function copyImage(src) {
  try {
    const bytes = await imageBytesOf(src);
    const bmp = await createImageBitmap(new Blob([bytes]));
    const c = document.createElement("canvas");
    c.width = bmp.width; c.height = bmp.height;
    c.getContext("2d").drawImage(bmp, 0, 0);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    if (!blob) throw new Error("png");
    let ok = false;
    try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); ok = true; } catch {}
    if (!ok) { window.DiscordNative.clipboard.copyImage(new Uint8Array(await blob.arrayBuffer()), src); ok = true; }
    toast(L("Imagem copiada", "Image copied"), { type: "success" });
  } catch {
    toast(L("Não foi possível copiar a imagem", "Couldn't copy the image"), { type: "error" });
  }
}
function imageMenu(e) {
  const img = e.target?.closest?.("img");
  const src = img?.currentSrc || img?.src;
  if (!src || !BdApi.ContextMenu?.open) return;
  e.preventDefault();
  e.stopPropagation();
  if (document.fullscreenElement) return;
  const menu = BdApi.ContextMenu.buildMenu([{ type: "text", label: L("Copiar imagem", "Copy image"), action: () => { copyImage(src); } }]);
  safe(() => BdApi.ContextMenu.open(e, menu));
}
const showInFolder = (full) => safe(() => window.DiscordNative?.fileManager?.showItemInFolder?.(full));
const viewer = { item: null };
const viewerBus = createBus();
function openViewer(item) { viewer.item = item; viewerBus.emit(); }
function closeViewer() { viewer.item = null; viewerBus.emit(); }
function MediaFolderRow() {
  const [used, setUsed] = React.useState(null);
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => mediaBus.sub(() => setTick((t) => t + 1)), []);
  React.useEffect(() => { const t = setTimeout(() => setUsed(safe(() => mediaUsage()) || 0), 50); return () => clearTimeout(t); }, [tick]);
  const open = () => { safe(() => Files.mkdir(mediaRoot())); showInFolder(mediaRoot()); };
  return h("button", { className: "dmtt-row", onClick: open },
    h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Abrir pasta LurkMedia", "Open LurkMedia folder"))),
    h("span", { className: "dmtt-row-detail" }, used == null ? "…" : used ? fmtBytes(used) : L("Vazia", "Empty")),
    h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })));
}
function MediaThumb({ uid, a, deleted }) {
  useBus(mediaBus);
  const [ref, seen] = useVisible();
  const kind = mediaKind(a);
  const full = a.local ? mediaFilePath(uid, a.local) : null;
  const local = useLocalUrl(kind !== "file" ? full : null, seen);
  const [broken, setBroken] = React.useState(false);
  const src = local || ((!full || local === false) && !broken ? a.proxy || a.url : null);
  const name = a.name || L("arquivo", "file");
  const open = () => (kind === "file" ? (full ? showInFolder(full) : a.url && window.open(a.url, "_blank")) : openViewer({ uid, a, kind, full, name }));
  const lost = !src && (broken || (!full && !a.url));
  return h("button", { ref, className: `dmtt-media is-${kind} ${deleted ? "is-deleted" : ""} ${lost ? "is-lost" : ""}`, title: name, onClick: lost ? undefined : open },
    kind === "image" && src ? h("img", { src, alt: "", onError: () => (local ? null : setBroken(true)) })
      : kind === "video" && src ? h(React.Fragment, null, h("video", { src, muted: true, preload: "metadata", playsInline: true, onError: () => (local ? null : setBroken(true)) }), h("span", { className: "dmtt-media-play" }, h(SIcon, { d: "M8 5v14l11-7z", size: 18 })))
      : h("span", { className: "dmtt-media-file" }, h(SIcon, { d: SI.archive, size: 18 }), h("span", null, lost ? L("Indisponível", "Unavailable") : name)),
    a.skipped === "size" && !full ? h("span", { className: "dmtt-media-note" }, L("Grande demais pra salvar", "Too large to save")) : null);
}
function MediaStrip({ m }) {
  const list = (m.attachments || []).filter((a) => a && (a.url || a.local || a.proxy));
  if (!list.length) return null;
  return h("div", { className: "dmtt-media-strip" }, list.map((a, i) => h(MediaThumb, { key: i, uid: m.userId, a, deleted: !!m.deletedAt })));
}
function ProfileImg({ uid, field, hash, className, fallback }) {
  useBus(mediaBus);
  const full = profileMediaFile(uid, field, hash);
  const local = useLocalUrl(full);
  const [broken, setBroken] = React.useState(false);
  if (full && local === null) return h("span", { className: `${className} dmtt-pc-lost` });
  const src = local || fallback;
  if (!src || broken) return h("span", { className: `${className} dmtt-pc-lost`, title: L("Imagem não disponível", "Image unavailable") }, "?");
  return h("img", { className: `${className} is-click`, src, alt: "", onError: () => setBroken(true), onClick: () => openViewer({ uid, kind: "image", full, url: src, name: field === "banner" ? "Banner" : L("Foto de perfil", "Avatar") }) });
}
function MediaViewer() {
  useBus(viewerBus);
  const it = viewer.item;
  const local = useLocalUrl(it?.kind !== "file" ? it?.full : null);
  const mediaRef = React.useRef(null);
  const fsRef = React.useRef(null);
  const [fs, setFs] = React.useState(false);
  const [fsMenu, setFsMenu] = React.useState(null);
  React.useEffect(() => {
    const on = () => { setFs(!!document.fullscreenElement && document.fullscreenElement === fsRef.current); setFsMenu(null); };
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);
  React.useEffect(() => {
    if (!it) return undefined;
    const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); if (document.fullscreenElement) safe(() => document.exitFullscreen?.()); else closeViewer(); } };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [it]);
  React.useEffect(() => () => closeViewer(), []);
  if (!it) return null;
  const src = local || (!it.full || local === false ? it.url || it.a?.proxy || it.a?.url : null);
  const full = () => safe(() => fsRef.current?.requestFullscreen?.());
  const exitFull = (e) => { e?.stopPropagation?.(); safe(() => document.exitFullscreen?.()); };
  const box = h("div", { className: "dmtt-viewer", onClick: (e) => { if (e.target === e.currentTarget) closeViewer(); } },
    h("div", { className: "dmtt-viewer-bar" },
      h("span", { className: "dmtt-viewer-name" }, it.name),
      h("button", { className: "dmtt-viewer-btn", onClick: full }, L("Tela cheia", "Full screen")),
      it.full ? h("button", { className: "dmtt-viewer-btn", onClick: () => showInFolder(it.full) }, L("Mostrar na pasta", "Show in folder")) : null,
      h("button", { className: "dmtt-viewer-btn", onClick: closeViewer, "aria-label": L("Fechar", "Close") }, h(SIcon, { d: "M6 6l12 12M18 6L6 18", size: 16 }))),
    h("div", { className: "dmtt-viewer-stage", onClick: (e) => { if (e.target === e.currentTarget) closeViewer(); } },
      !src ? h("div", { className: "dmtt-viewer-wait" }, it.full ? L("Carregando…", "Loading…") : L("Este arquivo não foi salvo a tempo e o Discord já removeu o original.", "This file wasn't saved in time and Discord already removed the original."))
        : h("div", { ref: fsRef, className: `dmtt-viewer-fs ${fs ? "is-fs" : ""}`, onClick: (e) => { setFsMenu(null); if (fs && e.target === e.currentTarget) exitFull(e); }, onContextMenu: (e) => { if (!fs) return; e.preventDefault(); e.stopPropagation(); if (e.target.tagName === "IMG") setFsMenu({ x: e.clientX, y: e.clientY, src: e.target.currentSrc || e.target.src }); } },
            fs && fsMenu ? h("div", { className: "dmtt-fsmenu", style: { left: Math.min(fsMenu.x, window.innerWidth - 180), top: Math.min(fsMenu.y, window.innerHeight - 50) } },
              h("button", { onClick: (e) => { e.stopPropagation(); copyImage(fsMenu.src); setFsMenu(null); } }, L("Copiar imagem", "Copy image"))) : null,
            it.kind === "video" ? h("video", { ref: mediaRef, src, controls: true, autoPlay: true, playsInline: true })
              : h("img", { ref: mediaRef, src, alt: "", onClick: () => (fs ? null : full()), style: { cursor: fs ? "default" : "zoom-in" } }),
            fs ? h("button", { className: "dmtt-viewer-fsclose", onClick: exitFull, "aria-label": L("Fechar tela cheia", "Exit full screen"), title: L("Fechar tela cheia", "Exit full screen") }, h(SIcon, { d: "M6 6l12 12M18 6L6 18", size: 22 })) : null)));
  return box;
}

const ARCHIVE_DIR = `LurkArchives${SUFFIX}`;
const archiveBus = createBus();
const getArchives = () => (Data.load(k("archives")) || []).filter((a) => a?.file);
function saveArchives(list) { Data.save(k("archives"), list); archiveBus.emit(); }
const archiveDir = () => Files.inPlugins(ARCHIVE_DIR);
const archivePath = (file) => Files.join(archiveDir(), file);
const isoDay = (ms) => { const d = new Date(ms); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
function writeArchive(messages) {
  Files.mkdir(archiveDir());
  const times = messages.map((m) => m.createdAt || 0);
  const from = Math.min(...times), to = Math.max(...times);
  const base = `messages_${isoDay(from)}_${isoDay(to)}`;
  let file = `${base}.json`;
  for (let i = 2; Files.exists(archivePath(file)); i++) file = `${base}_${i}.json`;
  const text = JSON.stringify({ format: "Lurk-archive", v: 1, plugin: VERSION, account: myId(), from, to, count: messages.length, messages });
  Files.writeSync(archivePath(file), text);
  saveArchives([{ file, from, to, count: messages.length, bytes: text.length, at: Date.now() }, ...getArchives()]);
}
function enforceMessageLimit() {
  const d = loadVip();
  const max = limitOf("vipMaxMessages", 200);
  const half = Math.max(100, Math.floor(max / 2));
  let changed = false;
  while (d.messages.length > max) {
    const cut = d.messages.length - half;
    const old = d.messages.slice(cut);
    try { writeArchive(old); } catch (e) { Logger.error("archive", e); break; }
    d.messages = d.messages.slice(0, cut);
    changed = true;
  }
  if (changed) saveVipSoon("messages");
}
function readArchive(entry) {
  return Files.read(archivePath(entry.file), true).then((text) => JSON.parse(text).messages || []);
}
function deleteArchive(entry) {
  try { Files.remove(archivePath(entry.file)); } catch (e) { Logger.error("archive delete", e); }
  saveArchives(getArchives().filter((a) => a.file !== entry.file));
}
const fmtBytes = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const archivePeriod = (a) => { const f = (ms) => { const d = new Date(ms); return L(`${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`, `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()}`); }; return isoDay(a.from) === isoDay(a.to) ? f(a.from) : `${f(a.from)} – ${f(a.to)}`; };
function applyStorageMigration() {
  if (Data.load("storageV2") || Data.load(k("storageV2"))) { if (!Data.load("storageV2")) Data.save("storageV2", Date.now()); return; }
  const cur = Data.load("settings") || {};
  Data.save("settings", { ...cur, vipMaxMessages: 2000 });
  settingsCache = null;
  Data.save("storageV2", Date.now());
  Data.save(k("storageV2"), Date.now());
}
function enforceLimits() {
  const d = loadVip();
  const ev = limitOf("vipMaxEvents", 100), vo = limitOf("vipMaxVoice", 50);
  if (d.events.length > ev) { d.events = d.events.slice(0, ev); saveVipSoon("events"); }
  if ((d.voice || []).length > vo) { d.voice = d.voice.slice(0, vo); saveVipSoon("voice"); }
  const ac = limitOf("vipMaxActs", 200);
  if ((d.acts || []).length > ac) { d.acts = d.acts.slice(0, ac); saveVipSoon("acts"); }
  enforceMessageLimit();
  const m = loadMentions(), mm = limitOf("mentionMax", 100);
  if (m.events.length > mm) { m.events = m.events.slice(0, mm); saveMentionsSoon(); }
  const c = loadCalls(), cm = limitOf("callMaxSessions", 50);
  if (c.sessions.length > cm) { c.sessions = c.sessions.slice(0, cm); saveCallsSoon(); }
  const hist = getHistory();
  if (hist.length > limitOf("maxEntries", 50)) saveHistory(trim(hist));
}

const getPendingReqs = () => Data.load(k("reqPending")) || {};
const savePendingReqs = (o) => Data.save(k("reqPending"), o);
const getCanceledReqs = () => (Data.load(k("reqCanceled")) || []).filter((r) => r?.userId && r?.at);
const getOutgoingReqs = () => Data.load(k("reqOutgoing")) || {};
const saveOutgoingReqs = (o) => { Data.save(k("reqOutgoing"), o); safe(() => friendsBus.emit()); };
const getDeclinedSent = () => (Data.load(k("reqDeclinedSent")) || []).filter((r) => r?.userId && r?.at);
function saveDeclinedSent(list) { Data.save(k("reqDeclinedSent"), list.slice(0, 2000)); reqBus.emit(); updateBadge(); safe(() => updateFriendsBadge()); }
function saveCanceledReqs(list) { Data.save(k("reqCanceled"), list.slice(0, 2000)); reqBus.emit(); updateBadge(); safe(() => updateFriendsBadge()); }

const MENTION_FILE = "LurkMentions";
const mentionData = { owner: null, events: [], timer: null, dirty: false };
function loadMentions() {
  if (mentionData.owner === myId()) return mentionData;
  flushMentions();
  mentionData.owner = myId();
  mentionData.events = safe(() => RawData.load(MENTION_FILE, `events_${myId()}`)) || [];
  return mentionData;
}
function flushMentions() {
  if (!mentionData.dirty || !mentionData.owner) return;
  clearTimeout(mentionData.timer);
  try { RawData.save(MENTION_FILE, `events_${mentionData.owner}`, mentionData.events); } catch (e) { Logger.error("mentions save", e); }
  mentionData.dirty = false;
}
function saveMentionsSoon() {
  mentionData.dirty = true;
  clearTimeout(mentionData.timer);
  mentionData.timer = setTimeout(flushMentions, 1500);
  mentionBus.emit();
  updateBadge();
}
function addMentionEvent(ev) {
  const d = loadMentions();
  d.events = [{ id: `${ev.type}-${ev.messageId || ""}-${Date.now()}`, at: Date.now(), ...ev }, ...d.events].slice(0, limitOf("mentionMax", 100));
  saveMentionsSoon();
}
function deleteMentionEvents(pred) {
  const d = loadMentions();
  d.events = d.events.filter((e) => !pred(e));
  saveMentionsSoon();
}

function migrateLegacy() {
  const me = myId();
  if (me === "unknown" || Data.load(`migrated_${me}`)) return false;
  let moved = 0;
  const copy = (oldFile, oldKey, save) => { const v = safe(() => RawData.load(oldFile, oldKey)); if (v !== undefined && v !== null) { save(v); moved++; } };
  if (!Data.load("settings")) copy(LEGACY, "settings", (v) => Data.save("settings", v));
  for (const key of ["history", "ignored", "seenAt", "vip", "reqPending", "reqCanceled", "firstContacts", "knownContacts"]) {
    if (Data.load(k(key)) == null) copy(LEGACY, `${key}_${me}`, (v) => Data.save(k(key), key === "firstContacts" ? v.filter((e) => e.via !== "message") : v));
  }
  const files = [[`${LEGACY}VIP`, VIP_FILE, ["events", "messages", "voice"]], [`${LEGACY}Mentions`, MENTION_FILE, ["events"]], [`${LEGACY}Calls`, CALL_FILE, ["sessions"]], [`${LEGACY}Backup`, BACKUP_FILE, ["list"]]];
  for (const [oldFile, newFile, keys] of files) {
    for (const kk of keys) { const key = `${kk}_${me}`; if (safe(() => RawData.load(newFile, key)) == null) copy(oldFile, key, (v) => RawData.save(newFile, key, v)); }
  }
  if (safe(() => RawData.load(SOUND_FILE, "file")) == null) copy(`${LEGACY}Sound`, "file", (v) => RawData.save(SOUND_FILE, "file", v));
  Data.save(`migrated_${me}`, Date.now());
  return moved > 0;
}

async function addVipById(input) {
  const id = String(input || "").match(/\d{17,20}/)?.[0];
  if (!id) return { ok: false, msg: L("Isso não parece um ID do Discord (17 a 20 números).", "That doesn't look like a Discord ID (17–20 digits).") };
  if (id === myId()) return { ok: false, msg: L("Esse é o seu próprio ID.", "That's your own ID.") };
  if (isVip(id)) return { ok: false, msg: L("Essa pessoa já está na Lista VIP.", "Already on your VIP list.") };
  let u = UserStore?.getUser?.(id);
  if (!u) { try { await UserFetcher?.getUser?.(id); } catch {} u = UserStore?.getUser?.(id); }
  if (!u) { try { await ProfileActions?.fetchProfile?.(id, { withMutualGuilds: true }); } catch {} u = UserStore?.getUser?.(id); }
  if (!u) return { ok: false, msg: L("Não encontrei ninguém com esse ID.", "No user found with that ID.") };
  const name = u.globalName || u.username;
  toggleVip(id, name);
  return { ok: true, id, name };
}

const diag = { version: VERSION, guildBar: null, toolbar: null, openDM: null, typingEvents: [] };
let diagTimer = null;
function saveDiag() {
  if (diagTimer) return;
  diagTimer = setTimeout(() => { diagTimer = null; try { Data.save("diagnostico", { ...diag, at: new Date().toISOString() }); } catch {} }, 60000);
}
function outline(el, depth = 0) {
  if (!el) return null;
  const cls = typeof el.className === "string" ? el.className : el.className?.baseVal || "";
  const o = { tag: el.tagName, cls: cls.slice(0, 90), aria: el.getAttribute?.("aria-label") || undefined, li: el.getAttribute?.("data-list-item-id") || undefined };
  if (depth < 2) o.kids = [...el.children].slice(0, 12).map((c) => outline(c, depth + 1));
  else o.kids = el.children.length;
  return o;
}

function defaultAvatar(user, id) {
  let idx = 0;
  try {
    idx = user?.discriminator && user.discriminator !== "0" ? Number(user.discriminator) % 5 : Number((BigInt(id) >> 22n) % 6n);
  } catch {}
  return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
}
function avatarOf(user, id) {
  try { const url = user?.getAvatarURL?.(null, 128, true); if (url) return url; } catch {}
  return defaultAvatar(user, id);
}
function nameOf(userId, fallback = {}) {
  const u = UserStore?.getUser?.(userId);
  return u?.globalName || fallback.globalName || fallback.name || u?.username || fallback.username || fallback.label || L("Usuário desconhecido", "Unknown user");
}
const displayName = (rec) => nameOf(rec.userId, rec);
const usernameOf = (userId, fallback = {}) => UserStore?.getUser?.(userId)?.username || fallback.username || null;
function channelLabel(ch) {
  if (!ch) return null;
  if (ch.name) return ch.name;
  const ids = ch.recipients || ch.rawRecipients?.map((r) => r.id) || [];
  return ids.map((id) => { const u = UserStore?.getUser?.(id); return u?.globalName || u?.username; }).filter(Boolean).join(", ") || L("Grupo", "Group");
}
const isFriendOf = (id) => safe(() => (RelationshipStore ? !!RelationshipStore.isFriend(id) : null));

function openDM(channelId, userId, isGroup) {
  try {
    if (!isGroup && userId) {
      const dm = ChannelStore?.getDMFromUserId?.(userId);
      if (dm && transitionTo) return transitionTo(`/channels/@me/${dm}`);
    }
    if (channelId && ChannelStore?.getChannel?.(channelId) && transitionTo) return transitionTo(`/channels/@me/${channelId}`);
    if (!isGroup && userId && PrivateChannelActions) {
      const src = String(PrivateChannelActions.openPrivateChannel);
      diag.openDM = src.slice(0, 300); saveDiag();
      if (/recipientIds/.test(src)) return PrivateChannelActions.openPrivateChannel({ recipientIds: [userId] });
    }
    if (channelId && transitionTo) return transitionTo(`/channels/@me/${channelId}`);
  } catch (e) { Logger.error(e); }
  toast(L("Não foi possível abrir a conversa.", "Couldn't open the DM."), { type: "error" });
}
function jumpTo(guildId, channelId, messageId) {
  try { if (transitionTo) return transitionTo(`/channels/${guildId || "@me"}/${channelId}${messageId ? `/${messageId}` : ""}`); } catch (e) { Logger.error(e); }
}

const pad = (n) => String(n).padStart(2, "0");
const fmtTime = (ms) => { const d = new Date(ms); return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`; };
const fmtHM = (ms) => fmtTime(ms).slice(0, 5);
const fmtDM = (ms) => {
  const d = new Date(ms);
  const day = startOfDay(ms), today = startOfDay(Date.now());
  if (day === today) return L(`hoje ${fmtHM(ms)}`, `today ${fmtHM(ms)}`);
  if (day === today - DAY) return L(`ontem ${fmtHM(ms)}`, `yesterday ${fmtHM(ms)}`);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}${d.getFullYear() !== new Date().getFullYear() ? `/${d.getFullYear()}` : ""} ${fmtHM(ms)}`;
};
const fmtDateOnly = (ms) => { const d = new Date(ms); return L(`${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`, `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()}`); };
const fmtDate = (ms) => { const d = new Date(ms); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${fmtTime(ms)}`; };
function fmtSecs(ms) {
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60), r = s % 60;
  if (m < 60) return `${m}min${r ? ` ${r}s` : ""}`;
  const hh = Math.floor(m / 60);
  if (hh < 48) return `${hh}h${m % 60 ? ` ${m % 60}min` : ""}`;
  return L(`${Math.floor(hh / 24)} dias`, `${Math.floor(hh / 24)} days`);
}
function fmtDurSec(ms) {
  const t = Math.max(0, Math.round(ms / 1000));
  if (t < 60) return `${Math.max(1, t)}s`;
  if (t >= 3600) return fmtDur(ms);
  const m = Math.floor(t / 60), sec = t % 60;
  return sec ? `${m}m ${String(sec).padStart(2, "0")}s` : `${m} min`;
}
function fmtDur(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return `${Math.max(1, Math.round(ms / 1000))}s`;
  if (m < 60) return `${m} min`;
  const hh = Math.floor(m / 60);
  if (hh < 48) return `${hh}h${m % 60 ? ` ${m % 60}min` : ""}`;
  return L(`${Math.floor(hh / 24)} dias`, `${Math.floor(hh / 24)} days`);
}
function attemptRange(a) {
  const base = a.lastTypingAt - a.startedAt;
  if ((a.signals || 1) <= 1 || base < 1000) return [0, 10000];
  return [base, base + 10000];
}
const attemptsOf = (r) => r.attempts || [attemptOf(r)];
const recordRange = (r) => attemptsOf(r).reduce(([lo, hi], a) => { const [l, x] = attemptRange(a); return [lo + l, hi + x]; }, [0, 0]);
const fmtRange = ([lo, hi]) => (lo < 1000 ? L(`por até ~${fmtSecs(hi)}`, `for up to ~${fmtSecs(hi)}`) : L(`entre ${fmtSecs(lo)} e ${fmtSecs(hi)}`, `for ${fmtSecs(lo)}–${fmtSecs(hi)}`));
const fmtRangeShort = ([lo, hi]) => (lo < 1000 ? L(`até ${fmtSecs(hi)}`, `up to ${fmtSecs(hi)}`) : `${fmtSecs(lo)}–${fmtSecs(hi)}`);

const DAY = 86400000;
const startOfDay = (ms) => { const d = new Date(ms); d.setHours(0, 0, 0, 0); return d.getTime(); };
function relTime(ms) {
  const diff = Date.now() - ms;
  if (diff < 60000) return L("agora", "now");
  if (diff < 3600000) return L(`há ${Math.floor(diff / 60000)} min`, `${Math.floor(diff / 60000)} min ago`);
  const today = startOfDay(Date.now());
  if (ms >= today) return fmtHM(ms);
  if (ms >= today - DAY) return L("ontem", "yesterday");
  const d = new Date(ms);
  return L(`${pad(d.getDate())}/${pad(d.getMonth() + 1)}`, `${pad(d.getMonth() + 1)}/${pad(d.getDate())}`);
}
function dayLabel(ms) {
  const today = startOfDay(Date.now());
  const day = startOfDay(ms);
  if (day === today) return L("Hoje", "Today");
  if (day === today - DAY) return L("Ontem", "Yesterday");
  const s = new Date(ms).toLocaleDateString(dateLocale(), { weekday: "long", day: "numeric", month: "long" });
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function groupByDay(items, getTime) {
  const days = [];
  const byLabel = new Map();
  for (const it of items) {
    const label = dayLabel(getTime(it));
    let d = byLabel.get(label);
    if (!d) { d = { label, items: [] }; byLabel.set(label, d); days.push(d); }
    d.items.push(it);
  }
  return days;
}

const labelMap = (pt, en) => new Proxy({}, { get: (_, key) => (lang() === "pt" ? pt : en)[key] });
const STATUS_PT = labelMap(
  { online: "Online", idle: "Ausente", dnd: "Não perturbar", offline: "Offline", invisible: "Invisível", streaming: "Transmitindo", unknown: "Sem status" },
  { online: "Online", idle: "Idle", dnd: "Do Not Disturb", offline: "Offline", invisible: "Invisible", streaming: "Streaming", unknown: "No status" });
const DEVICE_PT = labelMap(
  { desktop: "PC", mobile: "Celular", web: "Navegador", embedded: "Console", vr: "VR" },
  { desktop: "Desktop", mobile: "Mobile", web: "Browser", embedded: "Console", vr: "VR" });
function rawPresence(userId) {
  if (!PresenceStore) return null;
  try {
    const status = PresenceStore.getStatus?.(userId) || "offline";
    const cs = PresenceStore.getClientStatus?.(userId) || PresenceStore.getState?.()?.clientStatuses?.[userId] || {};
    return { status, devices: Object.keys(cs).filter((d) => cs[d] && cs[d] !== "offline") };
  } catch { return null; }
}
const presenceOf = (userId) => (getSettings().recordPresence ? rawPresence(userId) : null);

function effectiveStatus(p, isFriend) {
  if (!p?.status) return null;
  if (p.status !== "offline") return p.status;
  if (isFriend) return "invisible";
  if (isFriend === false) return "unknown";
  return "offline";
}
function fmtPresence(p, isFriend) {
  const st = effectiveStatus(p, isFriend);
  if (!st) return null;
  const dev = (p.devices || []).map((d) => DEVICE_PT[d] || d).join(", ");
  return `${STATUS_PT[st] || st}${dev ? ` (${dev})` : ""}`;
}
const fmtDevices = (devices) => (devices || []).map((d) => DEVICE_PT[d] || d).join(", ");
function currentStatus(id, isFriend) {
  const st = rawPresence(id)?.status;
  if (!st) return null;
  if (st !== "offline") return st;
  return isFriend ?? isFriendOf(id) ? "offline" : null;
}
const recordInvisible = (r) => attemptsOf(r).some((a) => effectiveStatus(a.presence, r.isFriend) === "invisible" || effectiveStatus(a.presenceEnd, r.isFriend) === "invisible");

const SOUND_FILE = "LurkSound";
const getCustomSound = () => safe(() => RawData.load(SOUND_FILE, "file"));
function playBeep(volume) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const gain = ctx.createGain();
    gain.gain.value = Math.max(0, Math.min(1, volume / 100)) * 0.3;
    gain.connect(ctx.destination);
    [0, 0.14].forEach((t, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = i ? 660 : 880;
      o.connect(gain);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + 0.1);
    });
    setTimeout(() => ctx.close(), 600);
  } catch {}
}
function playDiscordSound(name, vol) {
  if (!SoundUtils) throw new Error("módulo de som do Discord não encontrado");
  if (SoundUtils.play) { SoundUtils.play(name, vol / 100); return "play"; }
  const snd = SoundUtils.create(name, undefined, vol / 100);
  if (snd && "volume" in snd) snd.volume = vol / 100;
  snd?.play?.();
  return "create";
}
function playSound() {
  const s = getSettings();
  const vol = Math.max(0, Math.min(100, Number(s.soundVolume) || 0));
  try {
    if (s.soundSource === "discord") {
      try {
        diag.sound = { via: SoundUtils?.via || null, fn: playDiscordSound(s.discordSound || "message1", vol), name: s.discordSound };
        saveDiag();
        return;
      } catch (e) {
        diag.sound = { error: String(e?.message || e), via: SoundUtils?.via || null };
        saveDiag();
        toast(L("Não foi possível tocar o som do Discord; tocando o bip.", "Couldn't play the Discord sound; playing the beep instead."), { type: "warning" });
      }
    }
    if (s.soundSource === "custom") {
      const f = getCustomSound();
      if (f?.data) {
        const a = new Audio(f.data);
        a.volume = vol / 100;
        a.play().catch(() => playBeep(vol));
        return;
      }
    }
  } catch (e) { Logger.error("som", e); }
  playBeep(vol);
}

function isPlaying() {
  try {
    if (RunningGameStore?.getVisibleGame?.() || RunningGameStore?.getRunningGames?.()?.length) return true;
    return (PresenceStore?.getActivities?.(myId()) || []).some((a) => a?.type === 0);
  } catch { return false; }
}

const discreet = { streaming: false };
const discreetActive = () => { const s = getSettings(); return !!(s.discreet || (s.discreetAuto && discreet.streaming)); };
function checkMyStream() {
  const vs = safe(() => VoiceStateStore?.getVoiceStateForUser?.(myId()));
  const on = !!(vs && (vs.selfStream ?? vs.self_stream));
  if (on !== discreet.streaming) { discreet.streaming = on; safe(() => syncDOM()); }
}
const comboOf = (e) => {
  const key = e.key?.length === 1 ? e.key.toUpperCase() : e.key;
  if (!key || ["Control", "Shift", "Alt", "Meta"].includes(key)) return null;
  return [e.ctrlKey ? "Ctrl" : null, e.altKey ? "Alt" : null, e.shiftKey ? "Shift" : null, e.metaKey ? "Meta" : null, key].filter(Boolean).join("+");
};
let recordingShortcut = null;
function onDiscreetKey(e) {
  const combo = comboOf(e);
  if (!combo) return;
  if (recordingShortcut) { e.preventDefault(); e.stopPropagation(); recordingShortcut(combo); return; }
  if (combo !== getSettings().discreetKey) return;
  e.preventDefault();
  e.stopPropagation();
  setSetting("discreet", !getSettings().discreet);
  safe(() => syncDOM());
}
function focusActive() {
  const s = getSettings();
  if (!s.focusMode) return false;
  const me = myId();
  const myStatus = safe(() => SelfPresenceStore?.getStatus?.()) || safe(() => PresenceStore?.getStatus?.(me));
  if (s.focusOnDnd && myStatus === "dnd") return true;
  if (s.focusWhilePlaying && isPlaying()) return true;
  return false;
}
function quietActive() {
  const s = getSettings();
  if (!s.quietEnabled) return false;
  const toMin = (t) => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || "")); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
  const from = toMin(s.quietFrom), to = toMin(s.quietTo);
  if (from == null || to == null || from === to) return false;
  const d = new Date();
  const now = d.getHours() * 60 + d.getMinutes();
  return from < to ? now >= from && now < to : now >= from || now < to;
}
const health = { last: {}, early: false, menus: 0 };
const patchMenu = (id, fn) => { const undo = ContextMenu.patch(id, fn); health.menus++; return undo; };
const healthMark = (key) => { health.last[key] = Date.now(); };
const ALERT_MAX = 300;
let alertCache = null;
const getAlerts = () => (alertCache ??= Data.load(k("alertLog")) || []);
function flushAlerts() { if (alertCache) Data.save(k("alertLog"), alertCache); }
function logAlert(a) {
  const list = getAlerts();
  list.unshift(a);
  if (list.length > ALERT_MAX) list.length = ALERT_MAX;
  flushAlerts();
  alertBus.emit();
}
const alertBus = { subs: new Set(), emit() { for (const f of this.subs) safe(f); } };
function notify({ title, text, icon, onClick, toast: toastOn, desktop, sound }) {
  if (!(toastOn || desktop || sound)) return;
  const muted = focusActive() ? "focus" : quietActive() ? "quiet" : discreetActive() ? "discreet" : null;
  safe(() => logAlert({ at: Date.now(), title, text, icon: typeof icon === "string" ? icon : null, toast: !!(toastOn && getSettings().toastsEnabled), desktop: !!desktop, sound: !!sound, muted }));
  if (muted) return;
  if (toastOn) toast(text, { type: "info", timeout: 6000 });
  if (desktop) {
    try {
      const n = new Notification(title, { body: text, icon, silent: true });
      if (onClick) n.onclick = () => { try { window.focus(); } catch {} onClick(); };
    } catch {}
  }
  if (sound) playSound();
}

function saveFile(name, content, mime) {
  try {
    if (window.DiscordNative?.fileManager?.saveWithDialog) {
      window.DiscordNative.fileManager.saveWithDialog(new TextEncoder().encode(content), name);
      return;
    }
  } catch {}
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type: mime }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const csvEsc = (v) => { const s = v == null ? "" : String(v); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const toCsv = (head, rows) => "﻿" + [head.join(","), ...rows.map((r) => r.map(csvEsc).join(","))].join("\n");
const KIND_LABEL = labelMap({ dm: "DM", group: "Grupo", unknown: "DM oculta", guild: "Servidor" }, { dm: "DM", group: "Group", unknown: "Hidden DM", guild: "Server" });
const whereOf = (r) => (r.channelType === "guild" ? `#${r.channelName || L("canal", "channel")} · ${r.guildName || L("servidor", "server")}` : r.channelType === "group" ? (r.groupName || L("Grupo", "Group")) : null);
function typingCsv(rows) {
  return toCsv(
    L(["nome", "usuario", "user_id", "amigo", "tipo", "onde", "tentativas", "inicio", "parou", "tempo_digitando", "status_presenca", "status", "enviou_em"],
      ["name", "username", "user_id", "friend", "type", "where", "attempts", "started", "stopped", "typing_time", "presence", "status", "sent_at"]),
    rows.map((r) => [
      displayName(r), r.username, r.userId, r.isFriend == null ? "" : r.isFriend ? L("sim", "yes") : L("não", "no"),
      KIND_LABEL[r.channelType] || r.channelType, whereOf(r) || "", attemptsOf(r).length,
      fmtDate(r.startedAt), fmtDate(r.lastTypingAt), fmtRange(recordRange(r)),
      [...new Set(attemptsOf(r).map((a) => fmtPresence(a.presence, r.isFriend)).filter(Boolean))].join(" | "),
      r.status === "sent_later" ? L("Enviou depois", "Sent later") : L("Não enviou", "Not sent"), r.sentLaterAt ? fmtDate(r.sentLaterAt) : "",
    ]));
}

const sessions = new Map();
const pendingSent = new Map();
const invisibleThrottle = new Map();

function classify(channelId, userId) {
  const ch = ChannelStore?.getChannel?.(channelId);
  if (!ch) return { kind: "unknown" };
  if (ch.guild_id) {
    if (isVip(userId) && getSettings().vipTrackServers) return { kind: "guild", ch };
    return null;
  }
  if (ch.type === 1) return { kind: "dm", ch };
  if (ch.type === 3) return { kind: "group", ch };
  return null;
}
function guildInfo(ch) {
  return { guildId: ch?.guild_id || null, guildName: safe(() => GuildStore?.getGuild?.(ch?.guild_id)?.name) || null, channelName: ch?.name || null };
}

let invisCache = null;
const getInvisAct = () => (invisCache ??= Data.load(k("vipInvisAct")) || {});
function saveInvisSoon() { Data.save(k("vipInvisAct"), getInvisAct()); }
function clearInvisible(uid) { const a = getInvisAct(); if (a[uid]) { delete a[uid]; saveInvisSoon(); } }
function invisibleAt(uid) {
  if (!isVip(uid) || rawPresence(uid)?.status !== "offline" || !presenceTrusted(uid)) return null;
  if (vipVoice.has(uid)) return Date.now();
  return getInvisAct()[uid] || null;
}
const INVIS_VIA = {
  typing: () => [L("digitando", "typing"), L("Digitando", "Typing")],
  message: () => [L("mandou mensagem", "sent a message"), L("Mandou mensagem", "Sent a message")],
  edit: () => [L("editou uma mensagem", "edited a message"), L("Editou uma mensagem", "Edited a message")],
  delete: () => [L("apagou uma mensagem", "deleted a message"), L("Apagou uma mensagem", "Deleted a message")],
  reaction: () => [L("reagiu a uma mensagem", "reacted to a message"), L("Reagiu a uma mensagem", "Reacted to a message")],
  voice: () => [L("em call", "in a call"), L("Em call", "In a call")],
};
function invisViaText(e, cap) {
  const [low, up] = (INVIS_VIA[e.via] || INVIS_VIA.message)();
  const where = e.where ? L(` em ${e.where}`, ` in ${e.where}`) : e.via === "typing" || e.via === "message" ? L(" pra você", " to you") : "";
  let extra = "";
  if (e.via === "voice" && e.until && e.until - e.at >= 60000) {
    const still = e.userId && vipVoice.get(e.userId)?.joinedAt === e.callAt && rawPresence(e.userId)?.status === "offline";
    extra = still ? L(` · há ${fmtDur(Date.now() - e.at)}, ainda em call`, ` · for ${fmtDur(Date.now() - e.at)}, still in the call`) : L(` · por ${fmtDur(e.until - e.at)}`, ` · for ${fmtDur(e.until - e.at)}`);
  }
  return (cap ? up : low) + where + extra;
}
function cleanFalseInvisible() {
  if (Data.load(k("falseInvis1"))) return;
  const d = loadVip();
  const near = 6 * 3600000;
  const seen = new Map();
  for (const e of d.events) if (e.type === "presence") (seen.get(e.userId) || seen.set(e.userId, []).get(e.userId)).push(e.at);
  const keep = d.events.filter((e) => {
    if (e.type !== "invisible") return true;
    if (e.via === "delete" && e.where) return false;
    return isFriendOf(e.userId) || (seen.get(e.userId) || []).some((at) => Math.abs(at - e.at) <= near);
  });
  if (keep.length !== d.events.length) { d.events = keep; saveVipSoon("events"); }
  Data.save(k("falseInvis1"), Date.now());
}
function mergeInvisibleCallEvents(force) {
  if (!force && Data.load(k("invisMerged1"))) return;
  const d = loadVip();
  const out = [];
  let merged = 0;
  for (const e of d.events) {
    if (e.type === "invisible" && e.via === "voice") {
      const newer = out.find((x) => x.type === "invisible" && x.userId === e.userId);
      if (newer && newer.via === "voice" && newer.at - e.at <= 6 * 60000 && newer.at >= e.at) {
        newer.until = Math.max(newer.until || newer.at, e.until || e.at);
        newer.at = e.at;
        merged++;
        continue;
      }
      if (!e.until) e.until = e.at;
    }
    out.push(e);
  }
  if (merged) { d.events = out; saveVipSoon("events"); vipBus.emit(); }
  Data.save(k("invisMerged1"), Date.now());
}
function checkInvisible(userId, via, where) {
  if (!isVip(userId)) return;
  const p = rawPresence(userId);
  if (!p || p.status !== "offline" || !presenceTrusted(userId) || Date.now() < presenceHold) return;
  getInvisAct()[userId] = Date.now();
  saveInvisSoon();
  safe(() => placeLastSeen());
  const call = via === "voice" ? vipVoice.get(userId) : null;
  if (call) {
    const d = loadVip();
    const open = d.events.find((e) => e.type === "invisible" && e.userId === userId && e.via === "voice" && e.callAt === call.joinedAt);
    if (open) { open.until = Date.now(); saveVipSoon("events"); vipBus.emit(); return; }
    addVipEvent({ type: "invisible", userId, at: Date.now(), until: Date.now(), via, where: where || null, callAt: call.joinedAt });
  } else {
    const last = invisibleThrottle.get(userId) || 0;
    if (Date.now() - last < 5 * 60000) return;
    invisibleThrottle.set(userId, Date.now());
    addVipEvent({ type: "invisible", userId, at: Date.now(), via, where: where || null });
  }
  const s = getSettings();
  if (vipFlag(userId, "notifyInvisible")) {
    notify({
      title: L("Lista VIP", "VIP list"), text: L(`${nameOf(userId)} está invisível (${invisViaText({ via, where }, false)})`, `${nameOf(userId)} is invisible (${invisViaText({ via, where }, false)})`),
      icon: avatarOf(UserStore?.getUser?.(userId), userId), toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound,
    });
  }
}

const typingSeen = new Map();
const gwPatched = new WeakSet();
function onRawTyping(d) {
  const channelId = d?.channel_id, userId = d?.user_id;
  if (!channelId || !userId || d.guild_id || userId === myId()) return;
  const key = `${channelId}:${userId}`;
  later(() => {
    if (Date.now() - (typingSeen.get(key) || 0) < 2000) return;
    onTypingStart({ type: "TYPING_START", channelId, userId, viaGateway: true });
  }, 250);
}
function rawTypingFrom(args) {
  if (!args.some((a) => a === "TYPING_START")) return;
  const d = args.find((a) => a && typeof a === "object" && a.channel_id && a.user_id);
  if (d) onRawTyping(d);
}
function patchGatewayTyping() {
  const sock = safe(() => GatewayModule?.getSocket?.());
  if (!sock || gwPatched.has(sock)) return;
  const hooked = [];
  const tryPatch = (obj, name, label) => {
    if (!obj || typeof obj[name] !== "function") return;
    try { Patcher.before(obj, name, (_, args) => { try { rawTypingFrom(args); } catch {} }); hooked.push(label); } catch {}
  };
  tryPatch(sock, "_handleDispatch", "socket._handleDispatch");
  tryPatch(sock, "handleDispatch", "socket.handleDispatch");
  if (!hooked.length) tryPatch(sock.dispatcher, "receiveDispatch", "dispatcher.receiveDispatch");
  gwPatched.add(sock);
  diag.gatewayTyping = { hooked, at: new Date().toISOString() };
  saveDiag();
}
function onTypingStart(action) {
  healthMark("typing");
  try {
    const { channelId, userId } = action || {};
    if (!channelId || !userId || userId === myId()) return;
    if (!action.guildId) {
      if (typingSeen.size > 300) for (const [key, at] of typingSeen) if (Date.now() - at > 10000) typingSeen.delete(key);
      if (typingSeen.size > 900) typingSeen.clear();
      typingSeen.set(`${channelId}:${userId}`, Date.now());
    }
    { const fw = flashWatch.get(`${channelId}:${userId}`); if (fw) { clearTimeout(fw.timer); flashWatch.delete(`${channelId}:${userId}`); } }
    if (isVip(userId) && !isIgnoredPlace(channelId, action.guildId) && getInvisAct()[userId] && rawPresence(userId)?.status === "offline") { getInvisAct()[userId] = Date.now(); saveInvisSoon(); }
    const info = classify(channelId, userId);
    if (!info) return;
    const s = getSettings();
    if (info.kind === "group" && !s.trackGroupDMs) return;
    if (info.kind === "unknown" && !s.trackUnknownChannels) return;
    if (isIgnoredUser(userId) || isIgnoredPlace(channelId, action.guildId)) return;

    diag.typingEvents = [{ at: Date.now(), channelId, userId, kind: info.kind }, ...diag.typingEvents].slice(0, 15);
    saveDiag();

    const key = `${channelId}:${userId}`;
    const now = Date.now();
    let sess = sessions.get(key);
    const isNew = !sess;
    if (!sess) {
      const p = presenceOf(userId);
      sess = { key, channelId, userId, kind: info.kind, startedAt: now, lastTypingAt: now, signals: 0, timer: null, presence: p, presenceEnd: p };
      sessions.set(key, sess);
    } else {
      sess.presenceEnd = presenceOf(userId);
    }
    sess.lastTypingAt = now;
    sess.signals += 1;
    clearTimeout(sess.timer);
    sess.timer = setTimeout(() => endSession(key, true), TYPING_TIMEOUT);
    liveBus.emit();

    if (isNew) onSessionStart(sess, info);
  } catch (e) { Logger.error("TYPING_START", e); }
}

function onSessionStart(sess, info) {
  const s = getSettings();
  const u = UserStore?.getUser?.(sess.userId);
  const name = nameOf(sess.userId);
  const icon = avatarOf(u, sess.userId);
  const where = info.kind === "guild" ? `#${info.ch?.name || L("canal", "channel")} (${guildInfo(info.ch).guildName || L("servidor", "server")})`
    : info.kind === "group" ? L(`o grupo ${channelLabel(info.ch)}`, `the group ${channelLabel(info.ch)}`) : null;
  const startText = L(`${name} começou a digitar ${where ? `em ${where}` : "pra você"}...`, `${name} started typing ${where ? `in ${where}` : "to you"}...`);
  const vipTyping = vipFlag(sess.userId, "notifyTyping");

  if (info.kind !== "guild" && (s.startToast || s.startDesktop || s.startSound)) {
    notify({
      title: L("Começou a digitar", "Started typing"), text: startText, icon,
      onClick: () => openDM(sess.channelId, sess.userId, info.kind === "group"),
      toast: s.startToast, desktop: s.startDesktop, sound: s.startSound,
    });
  } else if (vipTyping) {
    notify({
      title: L("Lista VIP", "VIP list"), text: startText, icon,
      onClick: () => (info.kind === "guild" ? jumpTo(info.ch.guild_id, sess.channelId) : openDM(sess.channelId, sess.userId, info.kind === "group")),
      toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound,
    });
  }
  checkInvisible(sess.userId, "typing", info.kind === "guild" && info.ch?.name ? `#${info.ch.name}` : null);
}

function onMessageCreate(action) {
  healthMark("message");
  try {
    const msg = action?.message;
    if (!msg?.author?.id || action.optimistic) return;
    const channelId = action.channelId || msg.channel_id;
    const userId = msg.author.id;
    const key = `${channelId}:${userId}`;
    if (sessions.has(key)) { clearTimeout(flashWatch.get(key)?.timer); flashWatch.delete(key); endSession(key, false, "sent"); }
    else {
      checkFlash(key);
      const pend = pendingSent.get(key);
      if (pend) {
        clearTimeout(pend.timer);
        pendingSent.delete(key);
        updateRecord(pend.recordId, { status: "sent_later", sentLaterAt: Date.now() });
      }
    }
    const ch = ChannelStore?.getChannel?.(channelId);
    const gid = action.guildId || msg.guild_id || ch?.guild_id || null;
    if (isIgnoredPlace(channelId, gid)) return;
    if (!gid && ch) safe(() => noteContactChannel(ch));
    if (!gid && ch?.type === 1) {
      const other = userId === myId() ? (ch.recipients || []).map((r) => (typeof r === "object" ? r?.id : r))[0] : userId;
      if (other && isVip(other)) safe(() => recordReply(other, userId === myId(), Date.parse(msg.timestamp) || Date.now()));
    }
    if (userId === myId()) {
      if (!gid && ch?.type === 1) (ch.recipients || []).forEach(rememberContact);
      return;
    }
    if (!gid && (!ch || ch.type === 1)) rememberContact(userId);
    if (isVip(userId)) {
      const s = getSettings();
      if (s.vipRecordMessages && (gid || s.vipRecordDMs)) recordVipMessage(msg, channelId, gid, ch);
      if (gid && vipFlag(userId, "notifyMessage")) {
        const where = `#${ch?.name || L("canal", "channel")} · ${safe(() => GuildStore?.getGuild?.(gid)?.name) || L("servidor", "server")}`;
        const text = String(msg.content || "").slice(0, 120) || (msg.attachments?.length ? L("[anexo]", "[attachment]") : "");
        notify({
          title: L("Lista VIP", "VIP list"),
          text: L(`${nameOf(userId, getVipList()[userId] || {})} mandou mensagem em ${where}`, `${nameOf(userId, getVipList()[userId] || {})} sent a message in ${where}`) + (text ? `: ${text}` : ""),
          icon: avatarOf(UserStore?.getUser?.(userId), userId), onClick: () => jumpTo(gid, channelId, msg.id),
          toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound,
        });
        safe(() => updateSnipeBadge());
      }
      checkInvisible(userId, "message", gid && ch?.name ? `#${ch.name}` : null);
    }
    handleMentionCreate(msg, channelId, gid, ch);
  } catch (e) { Logger.error("MESSAGE_CREATE", e); }
}

function recordVipMessage(msg, channelId, guildId, ch) {
  const gid = guildId;
  const d = loadVip();
  if (d.messages.some((m) => m.id === msg.id)) return;
  const max = limitOf("vipMaxMessages", 200);
  d.messages = [{
    id: msg.id,
    userId: msg.author.id,
    guildId,
    channelId,
    guildName: safe(() => GuildStore?.getGuild?.(guildId)?.name) || null,
    channelName: gid ? (ch?.name || null) : (ch?.type === 3 ? channelLabel(ch) : null),
    isDM: !guildId,
    content: msg.content || "",
    attachments: mediaFromMessage(msg),
    stickers: (msg.sticker_items || msg.stickerItems || []).map((s) => s.name),
    createdAt: Date.parse(msg.timestamp) || Date.now(),
    edits: [],
    deletedAt: null,
    watched: !!(guildId && vipFlag(msg.author.id, "notifyMessage")),
  }, ...d.messages];
  if (d.messages.length > max) enforceMessageLimit();
  saveVipSoon("messages");
  safe(() => queueMessageMedia(d.messages[0]));
}
function onMessageUpdate(action) {
  try {
    const msg = action?.message;
    if (!msg?.id) return;
    if (isIgnoredPlace(msg.channel_id || action.channelId, msg.guild_id || action.guildId)) return;
    handleMentionUpdate(msg);
    const d = loadVip();
    const m = d.messages.find((x) => x.id === msg.id);
    if (!m) return;
    if (Array.isArray(msg.embeds) && msg.embeds.length) {
      const have = new Set((m.attachments || []).map((a) => a.embed || a.url));
      const extra = mediaFromMessage({ embeds: msg.embeds }).filter((a) => !have.has(a.embed || a.url));
      if (extra.length) { m.attachments = [...(m.attachments || []), ...extra]; saveVipSoon("messages"); safe(() => queueMessageMedia(m)); }
    }
    if (typeof msg.content !== "string") return;
    const last = m.edits.length ? m.edits[m.edits.length - 1].content : m.content;
    if (last === msg.content) return;
    m.edits.push({ at: Date.parse(msg.edited_timestamp) || Date.now(), content: msg.content });
    safe(() => checkInvisible(m.userId, "edit", m.guildId && m.channelName ? `#${m.channelName}` : null));
    saveVipSoon("messages");
  } catch (e) { Logger.error("MESSAGE_UPDATE", e); }
}
function markDeleted(ids) {
  const d = loadVip();
  let changed = false;
  for (const m of d.messages) {
    if (!m.deletedAt && ids.includes(m.id)) { m.deletedAt = Date.now(); changed = true; if (!m.guildId) safe(() => checkInvisible(m.userId, "delete", null)); }
  }
  if (changed) saveVipSoon("messages");
}
const onMessageDelete = (a) => { try { if (a?.id && !isIgnoredPlace(a.channelId, a.guildId)) { markDeleted([a.id]); handleMentionDelete([a.id]); } } catch (e) { Logger.error("MESSAGE_DELETE", e); } };
const onMessageDeleteBulk = (a) => { try { if (a?.ids?.length && !isIgnoredPlace(a.channelId, a.guildId)) { markDeleted(a.ids); handleMentionDelete(a.ids); } } catch (e) { Logger.error("MESSAGE_DELETE_BULK", e); } };
const earlyHandled = new WeakSet();
const EARLY = { MESSAGE_UPDATE: onMessageUpdate, MESSAGE_DELETE: onMessageDelete, MESSAGE_DELETE_BULK: onMessageDeleteBulk };
const onceEarly = (fn) => (a) => { if (a && typeof a === "object" && earlyHandled.has(a)) return; fn(a); };
function onEarlyDispatch(a) {
  if (!a || typeof a !== "object" || !EARLY[a.type] || earlyHandled.has(a)) return;
  safe(() => snipeInterceptor(a));
  earlyHandled.add(a);
  EARLY[a.type](a);
}
function patchEarlyDispatch() {
  if (typeof Dispatcher?.dispatch !== "function") return;
  try { Patcher.before(Dispatcher, "dispatch", (_, args) => { try { onEarlyDispatch(args[0]); } catch {} }); health.early = true; } catch (e) { Logger.error("dispatch patch", e); }
}

const mentionCache = new Map();
const reactionCache = new Map();
const CACHE_TTL = 24 * 3600000;

function placeOf(guildId, channelId) {
  const ch = ChannelStore?.getChannel?.(channelId);
  const gid = guildId || ch?.guild_id || null;
  return {
    guildId: gid,
    channelId,
    guildName: gid ? safe(() => GuildStore?.getGuild?.(gid)?.name) || null : null,
    channelName: gid ? (ch?.name || null) : (ch?.type === 3 ? channelLabel(ch) : null),
  };
}
const placeLabel = (e) => (e.guildId ? `#${e.channelName || L("canal", "channel")} · ${e.guildName || L("servidor", "server")}` : e.channelName ? L(`Grupo ${e.channelName}`, `Group ${e.channelName}`) : L("Privado", "DM"));
function trimCache(map) {
  const now = Date.now();
  for (const [key, v] of map) { if (now - (v.cachedAt || 0) > CACHE_TTL || map.size > 3000) map.delete(key); else break; }
}
const normalize = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function keywordList() {
  return String(getSettings().keywords || "").split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
}
function findKeyword(content) {
  const text = normalize(content);
  if (!text) return null;
  for (const kw of keywordList()) {
    const n = normalize(kw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`(^|[^\\p{L}\\p{N}])${n}($|[^\\p{L}\\p{N}])`, "u").test(text)) return kw;
  }
  return null;
}
function isGuildMuted(gid) { return !!safe(() => UserGuildSettingsStore?.isMuted?.(gid)); }

function handleMentionCreate(msg, channelId, gid, ch) {
  const s = getSettings();
  const me = myId();
  const author = msg.author;
  const mentionsMe = (msg.mentions || []).some((u) => (u?.id || u) === me);
  const refId = msg.message_reference?.message_id || msg.messageReference?.message_id;
  const refAuthor = msg.referenced_message?.author?.id
    || (refId ? safe(() => MessageStore?.getMessage?.(msg.message_reference?.channel_id || channelId, refId)?.author?.id) : null);
  const repliesMe = refAuthor === me;
  if ((repliesMe && s.mentionReply) || (mentionsMe && !repliesMe && s.mentionGhost)) {
    trimCache(mentionCache);
    mentionCache.set(msg.id, {
      cachedAt: Date.now(),
      kind: repliesMe ? "reply" : "ghost",
      messageId: msg.id,
      ...snapshotUser(author.id, author),
      ...placeOf(gid, channelId),
      content: msg.content || "",
      attachments: (msg.attachments || []).map((a) => a.filename),
      createdAt: Date.parse(msg.timestamp) || Date.now(),
      replyTo: repliesMe ? (msg.referenced_message?.content || safe(() => MessageStore?.getMessage?.(channelId, refId)?.content) || null) : null,
    });
  }
  if (gid && !author.bot && keywordList().length && !(s.keywordIgnoreMuted && isGuildMuted(gid))) {
    const kw = findKeyword(msg.content);
    if (kw) {
      const ev = { type: "keyword", keyword: kw, messageId: msg.id, ...snapshotUser(author.id, author), ...placeOf(gid, channelId), content: msg.content || "", createdAt: Date.parse(msg.timestamp) || Date.now() };
      addMentionEvent(ev);
      notify({
        title: L(`Palavra-chave: ${kw}`, `Keyword: ${kw}`), text: L(`${nameOf(author.id, ev)} em ${placeLabel(ev)}: `, `${nameOf(author.id, ev)} in ${placeLabel(ev)}: `) + String(msg.content).slice(0, 140),
        icon: ev.avatarURL, onClick: () => jumpTo(gid, channelId, msg.id),
        toast: s.keywordToast, desktop: s.keywordDesktop, sound: s.keywordSound,
      });
    }
  }
}
function handleMentionUpdate(msg) {
  const c = mentionCache.get(msg.id);
  if (!c || c.kind !== "ghost" || !Array.isArray(msg.mentions)) return;
  if (msg.mentions.some((u) => (u?.id || u) === myId())) return;
  mentionCache.delete(msg.id);
  pushMentionEvent({ ...c, type: "ghost", edited: true, newContent: msg.content ?? null, deletedAt: Date.now() });
}
function handleMentionDelete(ids) {
  for (const id of ids) {
    const c = mentionCache.get(id);
    if (!c) continue;
    mentionCache.delete(id);
    pushMentionEvent({ ...c, type: c.kind, deletedAt: Date.now() });
  }
}
function pushMentionEvent(ev) {
  delete ev.kind; delete ev.cachedAt;
  addMentionEvent(ev);
  const s = getSettings();
  const who = nameOf(ev.userId, ev);
  const lived = fmtDur((ev.deletedAt || Date.now()) - (ev.createdAt || Date.now()));
  const where = placeLabel(ev);
  const text = ev.type === "reply"
    ? L(`${who} respondeu você e apagou depois de ${lived} em ${where}`, `${who} replied to you and deleted it after ${lived} in ${where}`)
    : ev.edited ? L(`${who} te marcou e tirou a menção editando, depois de ${lived}, em ${where}`, `${who} pinged you and edited the mention out after ${lived} in ${where}`)
    : L(`${who} te marcou e apagou depois de ${lived} em ${where}`, `${who} pinged you and deleted it after ${lived} in ${where}`);
  notify({ title: ev.type === "reply" ? L("Resposta apagada", "Deleted reply") : "Ghost ping", text, icon: ev.avatarURL, onClick: () => jumpTo(ev.guildId, ev.channelId),
    toast: s.mentionToast, desktop: s.mentionDesktop, sound: s.mentionSound });
}

const emojiKey = (e) => e?.id || e?.name || "?";
const REACT_MAX = 2000;
const reactBus = createBus();
let reactCache = null;
let reactTimer = null;
const getVipReactions = () => (reactCache ??= Data.load(k("vipReactions")) || []);
function saveReactionsSoon() { reactBus.emit(); vipBus.emit(); if (reactTimer) return; reactTimer = setTimeout(flushReactions, 3000); }
function flushReactions() { if (!reactTimer) return; clearTimeout(reactTimer); reactTimer = null; Data.save(k("vipReactions"), getVipReactions().slice(0, REACT_MAX)); }
function recordVipReaction(a) {
  const s = getSettings();
  if (!s.vipRecordMessages || !isVip(a.userId) || isIgnoredPlace(a.channelId, a.guildId)) return;
  const gid = a.guildId || safe(() => ChannelStore?.getChannel?.(a.channelId)?.guild_id) || null;
  if (!gid && !s.vipRecordDMs) return;
  const list = getVipReactions();
  const ek = emojiKey(a.emoji);
  if (list.some((r) => r.messageId === a.messageId && r.userId === a.userId && r.emojiKey === ek && !r.removedAt)) return;
  const msg = safe(() => MessageStore?.getMessage?.(a.channelId, a.messageId));
  const author = msg?.author;
  list.unshift({
    kind: "reaction", id: `r:${a.messageId}:${a.userId}:${ek}:${Date.now()}`, userId: a.userId, messageId: a.messageId, emojiKey: ek,
    emoji: a.emoji ? { id: a.emoji.id || null, name: a.emoji.name || null, animated: !!a.emoji.animated } : null,
    ...placeOf(gid, a.channelId), at: Date.now(), removedAt: null,
    targetId: author?.id || null, targetName: author ? (author.id === myId() ? null : author.globalName || author.global_name || author.username || null) : null,
    snippet: msg ? String(msg.content || "").slice(0, 160) || (msg.attachments?.length ? L("[anexo]", "[attachment]") : "") : null,
  });
  if (list.length > REACT_MAX + 100) list.length = REACT_MAX;
  saveReactionsSoon();
}
function recordVipReactionRemove(a) {
  if (!isVip(a.userId)) return;
  const ek = emojiKey(a.emoji);
  const r = getVipReactions().find((x) => x.messageId === a.messageId && x.userId === a.userId && x.emojiKey === ek && !x.removedAt);
  if (!r) return;
  r.removedAt = Date.now();
  saveReactionsSoon();
  safe(() => updateSnipeBadge());
  if (!vipFlag(a.userId, "notifyReactRemove")) return;
  const st = getSettings();
  const em = r.emoji?.id ? `:${r.emoji.name}:` : r.emoji?.name || "";
  notify({
    title: L("Lista VIP", "VIP list"),
    text: L(`${nameOf(a.userId)} reagiu ${em} e tirou depois de ${fmtDur(r.removedAt - r.at)} em ${placeLabel(r)}`, `${nameOf(a.userId)} reacted ${em} and removed it after ${fmtDur(r.removedAt - r.at)} in ${placeLabel(r)}`),
    icon: avatarOf(UserStore?.getUser?.(a.userId), a.userId), onClick: () => jumpTo(r.guildId, r.channelId, r.messageId),
    toast: st.vipToast, desktop: st.vipDesktop, sound: st.vipSound,
  });
}
function onReactionAdd(a) {
  try {
    if (!a?.userId || a.userId === myId() || isIgnoredPlace(a.channelId, a.guildId)) return;
    if (isVip(a.userId)) safe(() => recordVipReaction(a));
    if (isVip(a.userId)) safe(() => checkInvisible(a.userId, "reaction", (a.guildId || ChannelStore?.getChannel?.(a.channelId)?.guild_id) ? (() => { const n = ChannelStore?.getChannel?.(a.channelId)?.name; return n ? `#${n}` : null; })() : null));
    if (!getSettings().mentionReaction) return;
    const msg = safe(() => MessageStore?.getMessage?.(a.channelId, a.messageId));
    const author = a.messageAuthorId || msg?.author?.id;
    if (author !== myId()) return;
    trimCache(reactionCache);
    reactionCache.set(`${a.messageId}:${a.userId}:${emojiKey(a.emoji)}`, {
      cachedAt: Date.now(), addedAt: Date.now(), emoji: a.emoji ? { id: a.emoji.id || null, name: a.emoji.name || null, animated: !!a.emoji.animated } : null,
      channelId: a.channelId, messageId: a.messageId, guildId: a.guildId || null, myContent: msg?.content || null,
    });
  } catch (e) { Logger.error("REACTION_ADD", e); }
}
function onReactionRemove(a) {
  try {
    if (a?.userId && !isIgnoredPlace(a.channelId, a.guildId)) safe(() => recordVipReactionRemove(a));
    const key = `${a?.messageId}:${a?.userId}:${emojiKey(a?.emoji)}`;
    const c = reactionCache.get(key);
    if (!c) return;
    reactionCache.delete(key);
    const ev = { type: "reaction", messageId: c.messageId, ...snapshotUser(a.userId), ...placeOf(c.guildId, c.channelId), emoji: c.emoji, myContent: c.myContent, createdAt: c.addedAt, deletedAt: Date.now() };
    addMentionEvent(ev);
    const s = getSettings();
    notify({
      title: L("Reação removida", "Reaction removed"), text: L(`${nameOf(a.userId, ev)} reagiu ${c.emoji?.id ? `:${c.emoji.name}:` : c.emoji?.name || ""} na sua mensagem e tirou ${fmtDur(ev.deletedAt - ev.createdAt)} depois`, `${nameOf(a.userId, ev)} reacted ${c.emoji?.id ? `:${c.emoji.name}:` : c.emoji?.name || ""} to your message and removed it ${fmtDur(ev.deletedAt - ev.createdAt)} later`),
      icon: ev.avatarURL, onClick: () => jumpTo(ev.guildId, ev.channelId, ev.messageId),
      toast: s.mentionToast, desktop: s.mentionDesktop, sound: s.mentionSound,
    });
  } catch (e) { Logger.error("REACTION_REMOVE", e); }
}

const vipVoice = new Map();
function usersInChannel(channelId) {
  const st = safe(() => VoiceStateStore?.getVoiceStatesForChannel?.(channelId)) || {};
  const vals = st instanceof Map ? [...st.values()] : Object.values(st);
  return vals.map((v) => v?.userId).filter(Boolean);
}
const RESUME_GAP = 10 * 60000;
let liveVoiceTimer = null;
let liveVoiceBeat = null;
const getLiveVoice = () => Data.load(k("vipVoiceLive")) || {};
function packVoice(v) {
  return { ...v, peers: [...(v.peers || [])], peerLog: v.peerLog || {}, events: v.events || [] };
}
function saveLiveVoice() {
  clearTimeout(liveVoiceTimer);
  liveVoiceTimer = null;
  const out = {};
  const now = Date.now();
  for (const [id, v] of vipVoice) out[id] = { rec: packVoice(v), sessionId: v.sessionId || null, seenAt: now };
  const prev = getLiveVoice();
  for (const [id, x] of Object.entries(prev)) if (!out[id] && x.keep) out[id] = x;
  Data.save(k("vipVoiceLive"), out);
}
function saveLiveVoiceSoon() {
  if (liveVoiceTimer) return;
  liveVoiceTimer = setTimeout(() => safe(saveLiveVoice), 3000);
}
const STREAM_SUB = "Transmissões";
const STREAM_MAX = 600;
const getStreamShots = () => Data.load(k("streamShots")) || {};
const streamState = { blockedUntil: 0, last: new Map(), lastUrl: new Map(), busy: false, status: null };
const streamBus = createBus();
function streamKeyOf(v) {
  if (!v?.channelId || !v?.userId) return null;
  return v.guildId ? `guild:${v.guildId}:${v.channelId}:${v.userId}` : `call:${v.channelId}:${v.userId}`;
}
const pad2 = (n) => String(n).padStart(2, "0");
const stampOf = (at) => { const d = new Date(at); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}_${pad2(d.getHours())}-${pad2(d.getMinutes())}-${pad2(d.getSeconds())}`; };
function streamStartOf(v) {
  const on = (v.events || []).filter((e) => e.flag === "streamed" && e.on).pop();
  return on?.at || v.joinedAt || Date.now();
}
function streamPlaceOf(v) {
  const ch = safe(() => ChannelStore?.getChannel?.(v.channelId)) || null;
  const chName = ch?.name || v.channelName || "";
  if (!v.guildId) return chName ? `Grupo ${chName}` : "Call no privado";
  const gName = safe(() => GuildStore?.getGuild?.(v.guildId)?.name) || v.guildName || "Servidor";
  return chName ? `${gName} - ${chName}` : gName;
}
const normUrl = (u) => { try { const x = new URL(u); return x.origin + x.pathname; } catch { return String(u || "").split("?")[0]; } };
function bytesSig(b) {
  let x = 2166136261 >>> 0;
  const step = Math.max(1, Math.floor(b.length / 4096));
  for (let i = 0; i < b.length; i += step) x = Math.imul(x ^ b[i], 16777619) >>> 0;
  return `${b.length}:${x.toString(36)}`;
}
async function captureStream(v) {
  const key = streamKeyOf(v);
  if (!key || !RestAPI?.get) return;
  let res;
  try {
    res = await bgGet({ url: `/streams/${encodeURIComponent(key)}/preview`, query: { version: Date.now() }, oldFormErrors: true });
  } catch (e) {
    const st = Number(e?.status) || 0;
    if (st === 403 || st === 451 || st === 401) { streamState.blockedUntil = Date.now() + 6 * 3600000; streamState.status = { ok: false, at: Date.now(), code: st }; streamBus.emit(); }
    return;
  }
  const url = res?.body?.url;
  if (!url) return;
  streamState.status = { ok: true, at: Date.now() };
  const start = streamStartOf(v);
  const uKey = `${v.userId}|${start}`;
  if (streamState.lastUrl.get(uKey) === normUrl(url)) return;
  const full = (() => { try { const x = new URL(url); ["width", "height", "quality"].forEach((q) => x.searchParams.delete(q)); return x.toString(); } catch { return url; } })();
  let bytes = await fetchBytes(full, 20 * 1048576).catch(() => null);
  if (!bytes?.length && full !== url) bytes = await fetchBytes(url, 20 * 1048576).catch(() => null);
  if (!bytes?.length || sealed) return;
  const sig = bytesSig(bytes);
  streamState.lastUrl.set(uKey, normUrl(url));
  const prev = streamState.last.get(v.userId);
  const all = getStreamShots();
  const list = all[v.userId] || [];
  if (prev === sig || list[0]?.sig === sig) { streamState.last.set(v.userId, sig); return; }
  const dir = findUserDir(v.userId, true);
  const sub = Files.join(dir, STREAM_SUB);
  if (!Files.exists(sub)) Files.mkdir(sub);
  const known = list.find((x) => x.stream === start && x.folder);
  const folder = known?.folder || `${stampOf(start).slice(0, 16)} - ${cleanName(streamPlaceOf(v), 60) || "Transmissão"}`;
  const sdir = Files.join(sub, folder);
  if (!Files.exists(sdir)) Files.mkdir(sdir);
  const at = Date.now();
  const ext = extOf(url) && IMAGE_EXT.includes(extOf(url)) ? extOf(url) : "jpg";
  const n = list.filter((x) => x.stream === start).length + 1;
  const file = `${String(n).padStart(3, "0")}_${stampOf(at).slice(11)}.${ext}`;
  await Files.write(Files.join(sdir, file), bytes);
  streamState.last.set(v.userId, sig);
  list.unshift({ at, file: `${STREAM_SUB}/${folder}/${file}`, folder, stream: start, place: streamPlaceOf(v), sig, channelId: v.channelId, guildId: v.guildId || null, joinedAt: v.joinedAt });
  for (const old of list.splice(STREAM_MAX)) safe(() => {
    const f = mediaFilePath(v.userId, old.file);
    if (f) Files.remove(f);
    if (old.folder && !list.some((x) => x.folder === old.folder)) { const fd = Files.join(sub, old.folder); if (Files.exists(fd) && !Files.list(fd).length) Files.remove(fd); }
  });
  all[v.userId] = list;
  Data.save(k("streamShots"), all);
  mediaBus.emit();
  streamBus.emit();
}
async function streamTick() {
  const s = getSettings();
  if (!sameAccount() || !s.vipStreamShots || !s.mediaSave || streamState.busy || Date.now() < streamState.blockedUntil) return;
  const live = [...vipVoice.values()].filter((v) => v?.now?.streamed && isVip(v.userId));
  for (const key of [...streamState.lastUrl.keys()]) if (!live.some((v) => key === `${v.userId}|${streamStartOf(v)}`)) streamState.lastUrl.delete(key);
  if (!live.length) return;
  streamState.busy = true;
  try { for (const v of live) await captureStream(v).catch(() => {}); } finally { streamState.busy = false; }
}
function streamShotsOf(uid, from, to) {
  const list = (getStreamShots()[uid] || []).filter((x) => mediaFilePath(uid, x.file));
  return from ? list.filter((x) => x.at >= from && (!to || x.at <= to + 60000)) : list;
}
function StreamPreview({ v }) {
  useBus(streamBus, mediaBus);
  useTicker(30000);
  const shot = streamShotsOf(v.userId, v.joinedAt)[0];
  const full = shot ? mediaFilePath(v.userId, shot.file) : null;
  const url = useLocalUrl(full);
  if (!v.now?.streamed) return null;
  const blocked = !shot && streamState.status && !streamState.status.ok;
  return h("div", { className: "dmtt-sprev" },
    url ? h("button", { className: "dmtt-sprev-img", onClick: () => openViewer({ uid: v.userId, a: { name: L("Transmissão", "Stream"), local: shot.file, type: "image/jpeg" }, kind: "image", full, name: L("Transmissão", "Stream") }) }, h("img", { src: url, alt: "" }), h("span", { className: "dmtt-sprev-live" }, L("AO VIVO", "LIVE")))
      : h("div", { className: "dmtt-sprev-empty" }, h(SIcon, { d: SI.button, size: 18 }), h("span", null, blocked ? L("Prévia indisponível na sua região", "Preview unavailable in your region") : L("Aguardando a prévia da transmissão", "Waiting for the stream preview"))),
    shot ? h("div", { className: "dmtt-sprev-meta" }, L(`Prévia de ${fmtHM(shot.at)} · atualiza sozinha`, `Preview from ${fmtHM(shot.at)} · updates on its own`)) : null);
}
function StreamShotsStrip({ v }) {
  useBus(mediaBus);
  const shots = streamShotsOf(v.userId, v.joinedAt, v.leftAt);
  if (!shots.length) return null;
  return h(React.Fragment, null,
    h("div", { className: "dmtt-mini-h" }, L(`Capturas da transmissão · ${shots.length}`, `Stream captures · ${shots.length}`)),
    h("div", { className: "dmtt-gallery dmtt-sprev-strip" }, shots.slice(0, 12).map((x) => h(MediaThumb, { key: x.file, uid: v.userId, a: { name: `${L("Transmissão", "Stream")} ${fmtHM(x.at)}`, local: x.file, type: "image/jpeg" } }))));
}
const ACT_KIND = { 0: "game", 5: "game", 2: "music", 3: "watch", 1: "stream" };
const ACT_GRACE = 2 * 60000;
const ACT_STALE = 3 * 60000;
const ACT_TRAIT = { first: 1, duration: 2, live: 3, back: 5, streak: 8 };
const actOnFor = (uid) => !!getVipList()[uid]?.trackActivity;
const actOn = () => Object.values(getVipList()).some((x) => x?.trackActivity);
const actKindAllowed = (kind) => { const s = getSettings(); return kind === "game" ? s.vipActGames !== false : kind === "music" ? s.vipActMusic !== false : s.vipActOther !== false; };
const actId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
function actImage(a) {
  const img = a?.assets?.large_image || a?.assets?.small_image || "";
  if (!img) return null;
  if (img.startsWith("spotify:")) return `https://i.scdn.co/image/${img.slice(8)}`;
  if (img.startsWith("mp:")) return `https://media.discordapp.net/${img.slice(3)}`;
  if (/^\d+$/.test(img) && a.application_id) return `https://cdn.discordapp.com/app-assets/${a.application_id}/${img}.png`;
  if (/^https?:\/\//.test(img)) return img;
  return null;
}
function actKey(a, kind) {
  return kind === "music" ? `music:${a.name || "music"}` : `${kind}:${a.application_id || String(a.name || "").toLowerCase()}`;
}
function actTrack(a) {
  const ts = a.timestamps || {};
  const start = Number(ts.start) || null, end = Number(ts.end) || null;
  return { id: a.sync_id || `${a.details || ""}|${a.state || ""}`, title: a.details || a.name || "", artist: String(a.state || "").replace(/;\s*/g, ", "), album: a.assets?.large_text || null, image: actImage(a), at: start || Date.now(), ms: start && end ? end - start : null };
}
function observeActivities(uid, activities, at = Date.now()) {
  if (!actOnFor(uid)) return;
  const d = loadVip();
  const acts = d.acts;
  const cur = (activities || []).map((a) => ({ a, kind: ACT_KIND[a?.type] })).filter((x) => x.kind && x.a?.name && actKindAllowed(x.kind));
  const keys = new Set();
  let changed = false;
  for (const { a, kind } of cur) {
    const key = actKey(a, kind);
    if (keys.has(key)) continue;
    keys.add(key);
    let s = acts.find((x) => x.userId === uid && x.key === key && !x.endedAt);
    if (!s) {
      const recent = acts.find((x) => x.userId === uid && x.key === key && x.endedAt && at - x.endedAt <= ACT_GRACE);
      if (recent) { recent.endedAt = null; s = recent; changed = true; }
    }
    const tsStart = Number(a.timestamps?.start) || null;
    if (!s) {
      const startedAt = kind !== "music" && tsStart && tsStart <= at && at - tsStart < 2 * 86400000 ? tsStart : at;
      s = { id: actId(), userId: uid, key, kind, name: kind === "music" ? a.name : a.name, appId: a.application_id || null, startedAt, firstSeen: at, lastSeen: at, endedAt: null, src: "live", details: kind === "music" ? null : a.details || null, state: kind === "music" ? null : a.state || null, image: kind === "music" ? null : actImage(a), tracks: [] };
      acts.unshift(s);
      changed = true;
    }
    s.lastSeen = at;
    if (kind === "music") {
      const t = actTrack(a);
      const last = s.tracks[s.tracks.length - 1];
      if (t.title && (!last || last.id !== t.id)) { s.tracks.push(t); if (s.tracks.length > 400) s.tracks.shift(); s.image = t.image || s.image; changed = true; }
    } else {
      const det = a.details || null, st = a.state || null, img = actImage(a);
      if (det !== s.details || st !== s.state) { s.details = det; s.state = st; changed = true; }
      if (img && img !== s.image) { s.image = img; changed = true; }
    }
  }
  for (const s of acts) {
    if (s.userId !== uid || s.endedAt || keys.has(s.key) || s.src === "profile") continue;
    s.endedAt = at - s.lastSeen > ACT_STALE ? s.lastSeen : at;
    changed = true;
  }
  if (changed) {
    d.acts = acts.slice(0, limitOf("vipMaxActs", 200));
    saveVipSoon("acts");
  }
}
function actBeatTick() {
  if (!sameAccount() || !actOn()) return;
  const now = Date.now();
  for (const id of Object.keys(getVipList()).filter(actOnFor)) {
    const raw = rawActivities.get(id);
    const acts = raw?.activities || safe(() => PresenceStore?.getActivities?.(id)) || [];
    safe(() => observeActivities(id, acts, now));
  }
}
const actTraitsOf = (traits) => {
  const t = {};
  for (const x of traits || []) {
    if (x?.type === ACT_TRAIT.first && x.first_time) t.first = true;
    else if (x?.type === ACT_TRAIT.duration) t.seconds = Number(x.duration_seconds) || null;
    else if (x?.type === ACT_TRAIT.back && x.resurrected_last_played) t.back = Date.parse(x.resurrected_last_played) || null;
    else if (x?.type === ACT_TRAIT.streak) t.streak = Number(x.streak_count_days) || null;
    else if (x?.type === ACT_TRAIT.live && x.is_live) t.live = true;
  }
  return t;
};
function parseOutboxEntry(e) {
  const x = e?.extra || {};
  const tr = actTraitsOf(e?.traits);
  if (e?.content_type === 1 || x.type === "played_game_extra") {
    const start = Date.parse(e.started_at) || null, end = Date.parse(e.ended_at) || null;
    return { pid: e.id, kind: "game", name: x.game_name || null, appId: x.application_id || null, start, end: end || (start && tr.seconds ? start + tr.seconds * 1000 : null), traits: tr };
  }
  if (e?.content_type === 5 || x.type === "listened_session_extra") {
    const tracks = (x.entries || []).map((t) => ({ title: t?.media?.title || "", artist: (t?.media?.artists || []).map((ar) => ar?.name).filter(Boolean).join(", "), album: t?.media?.parent_title || null, image: t?.media?.image_url || null, ms: Number(t?.media?.duration_ms) || null, repeat: Number(t?.repeat_count) || 0, id: t?.media?.external_id || t?.media?.title })).filter((t) => t.title);
    const upd = Date.parse(x.last_update) || null;
    return { pid: e.id, kind: "music", name: tracks[0]?.title ? "Spotify" : "Música", provider: x.entries?.[0]?.media?.provider || null, start: upd, end: upd, approx: true, tracks, traits: tr, expires: Date.parse(e.expires_at) || null };
  }
  const name = x.game_name || x.media_title || x.title || x.name || null;
  if (!name) return null;
  const start = Date.parse(e.started_at) || Date.parse(x.last_update) || null;
  return { pid: e.id, kind: "watch", name, appId: x.application_id || null, start, end: Date.parse(e.ended_at) || start, approx: !e.started_at, traits: tr };
}
function matchActFor(acts, uid, p) {
  return acts.find((s) => s.userId === uid && s.kind === p.kind && (s.profile?.id === p.pid || (
    (p.kind === "music" || (p.appId && s.appId === p.appId) || String(s.name || "").toLowerCase() === String(p.name || "").toLowerCase()) &&
    p.start && (s.startedAt - 20 * 60000) <= (p.end || p.start) && (p.start - 20 * 60000) <= (s.endedAt || s.lastSeen || Date.now()))));
}
const actProfileState = new Map();
async function syncOutbox(uid) {
  if (!actOnFor(uid) || !RestAPI?.get) return;
  let entries;
  try {
    const res = await bgGet({ url: `/content-inventory/users/${uid}/outbox`, oldFormErrors: true });
    entries = Array.isArray(res?.body?.entries) ? res.body.entries : null;
  } catch { return; }
  if (!entries) return;
  const now = Date.now();
  const d = loadVip();
  const acts = d.acts;
  const parsed = entries.map(parseOutboxEntry).filter((p) => p && actKindAllowed(p.kind));
  const ids = new Set(parsed.map((p) => p.pid));
  let changed = false;
  for (const p of parsed) {
    let s = matchActFor(acts, uid, p);
    if (!s) {
      s = { id: actId(), userId: uid, key: `${p.kind}:${p.appId || String(p.name || "").toLowerCase()}`, kind: p.kind, name: p.name, appId: p.appId || null, startedAt: p.start || now, firstSeen: now, lastSeen: p.end || p.start || now, endedAt: p.end || p.start || now, src: "profile", approx: !!p.approx, details: null, state: null, image: p.tracks?.[0]?.image || null, tracks: p.tracks ? p.tracks.map((t) => ({ ...t, at: null })) : [] };
      acts.unshift(s);
      changed = true;
    }
    const prof = s.profile || {};
    const next = { id: p.pid, seenAt: prof.seenAt || now, lastAt: now, traits: p.traits, removedAt: null, start: p.start, end: p.end };
    if (JSON.stringify({ ...prof, lastAt: 0, seenAt: 0 }) !== JSON.stringify({ ...next, lastAt: 0, seenAt: 0 })) changed = true;
    s.profile = next;
    if (s.missing) { delete s.missing; changed = true; }
    if (p.kind === "music" && p.tracks?.length && s.src === "profile" && s.tracks.length < p.tracks.length) { s.tracks = p.tracks.map((t) => ({ ...t, at: null })); changed = true; }
  }
  const oldest = parsed.reduce((m, p) => Math.min(m, p.start || Infinity), Infinity);
  for (const s of acts) {
    if (s.userId !== uid) continue;
    if (s.profile?.id && !ids.has(s.profile.id) && !s.profile.removedAt) {
      const expired = s.kind === "music" ? true : false;
      const olderStillThere = parsed.some((p) => p.start && s.profile.start && p.start < s.profile.start);
      if (!expired && olderStillThere) { s.profile.removedAt = now; changed = true; }
    }
    if (s.src === "live" && s.kind === "game" && s.endedAt && !s.profile && !s.missing && now - s.endedAt > 30 * 60000 && s.endedAt - s.startedAt >= 5 * 60000 && oldest < s.startedAt) {
      s.missing = now;
      changed = true;
    }
  }
  actProfileState.set(uid, now);
  if (changed) { d.acts = acts.slice(0, limitOf("vipMaxActs", 200)); saveVipSoon("acts"); }
}
let actBeat = null, actSyncBeat = null, actSyncIdx = 0;
function startActivityWatch() {
  clearInterval(actBeat); clearInterval(actSyncBeat);
  actBeat = setInterval(() => safe(actBeatTick), 60000);
  later(actBeatTick, 3000);
  actSyncBeat = setInterval(() => {
    if (!actOn()) return;
    const ids = Object.keys(getVipList()).filter(actOnFor);
    if (!ids.length) return;
    const id = ids[actSyncIdx++ % ids.length];
    if (Date.now() - (actProfileState.get(id) || 0) < 25 * 60000) return;
    syncOutbox(id).catch(() => {});
  }, 90000);
}
function stopActivityWatch() { clearInterval(actBeat); clearInterval(actSyncBeat); actBeat = actSyncBeat = null; }
const ACT_VERB = labelMap({ game: "Jogando", music: "Ouvindo", watch: "Assistindo", stream: "Transmitindo" }, { game: "Playing", music: "Listening to", watch: "Watching", stream: "Streaming" });
const ACT_ICON = { game: "M6 11h4M8 9v4M15 12h.01M18 10h.01M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.9 7.2A2.5 2.5 0 0 0 4.28 18.5c.67 0 1.31-.27 1.78-.74L8 16h8l1.94 1.76c.47.47 1.11.74 1.78.74a2.5 2.5 0 0 0 2.48-2.71l-.9-7.2A4 4 0 0 0 17.32 5z", music: "M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z", watch: "M2 7h20v12H2zM7 3l5 4 5-4", stream: "M2 7h20v12H2zM10 11l4 2-4 2z" };
const ACT_COLOR = { game: "#5865f2", music: "#1db954", watch: "#e67e22", stream: "#9b84ee" };
const actLive = (s) => !s.endedAt && s.src === "live" && Date.now() - s.lastSeen < ACT_STALE;
const actTitle = (s) => (s.kind === "music" ? (s.tracks[s.tracks.length - 1]?.title || s.name) : s.name);
const appIconCache = new Map();
const appIconBus = createBus();
let appIconQueue = new Set(), appIconTimer = null;
const appIconUrl = (id, hash) => (hash ? `https://cdn.discordapp.com/app-icons/${id}/${hash}.png?size=128` : null);
function appIconOf(id) {
  if (!id) return null;
  if (appIconCache.has(id)) return appIconCache.get(id);
  const stored = (Data.load(k("appIcons")) || {})[id];
  if (stored !== undefined) { appIconCache.set(id, stored); return stored; }
  const local = safe(() => ApplicationStore?.getApplication?.(id));
  if (local?.icon) { appIconCache.set(id, appIconUrl(id, local.icon)); return appIconCache.get(id); }
  appIconCache.set(id, null);
  appIconQueue.add(id);
  clearTimeout(appIconTimer);
  appIconTimer = later(fetchAppIcons, 400);
  return null;
}
async function fetchAppIcons() {
  const ids = [...appIconQueue].slice(0, 25);
  appIconQueue = new Set([...appIconQueue].slice(25));
  if (!ids.length || !RestAPI?.get) return;
  let list = null;
  try {
    const res = await bgGet({ url: "/applications/public", query: { application_ids: ids }, oldFormErrors: true });
    list = Array.isArray(res?.body) ? res.body : null;
  } catch {}
  const saved = Data.load(k("appIcons")) || {};
  for (const id of ids) {
    const app = list?.find((a) => a?.id === id);
    const url = app ? appIconUrl(id, app.icon) : null;
    appIconCache.set(id, url);
    if (list) saved[id] = url;
  }
  if (list) Data.save(k("appIcons"), saved);
  appIconBus.emit();
  if (appIconQueue.size) appIconTimer = later(fetchAppIcons, 1500);
}
function ActCover({ s, size = 40 }) {
  useBus(appIconBus);
  const [bad, setBad] = React.useState(false);
  const src = !bad && (s.image || (s.kind === "music" ? s.tracks?.find((t) => t.image)?.image : appIconOf(s.appId)));
  return src ? h("img", { className: "dmtt-act-cover", src, alt: "", style: { width: size, height: size }, onError: () => setBad(true) })
    : h("span", { className: "dmtt-act-cover is-icon", style: { width: size, height: size, background: ACT_COLOR[s.kind] || "#5865f2" } }, h(SIcon, { d: ACT_ICON[s.kind] || ACT_ICON.game, size: Math.round(size * 0.5) }));
}
const fmtAgoLong = (at) => { const days = Math.round((Date.now() - at) / 86400000); return days >= 60 ? L(`${Math.round(days / 30)} meses`, `${Math.round(days / 30)} months`) : L(`${days} dias`, `${days} days`); };
function ActTags({ s }) {
  const t = s.profile?.traits || {};
  const tags = [];
  if (t.first) tags.push([L("Novo jogador", "New player"), "is-green"]);
  if (t.back) tags.push([L(`Retornando após ${fmtAgoLong(t.back)}`, `Back after ${fmtAgoLong(t.back)}`), "is-blue"]);
  if (t.streak && t.streak > 1) tags.push([L(`${t.streak} dias seguidos`, `${t.streak}-day streak`), "is-blue"]);
  if (s.src === "profile") tags.push([L("visto no perfil", "seen on profile"), ""]);
  if (s.profile?.removedAt) tags.push([L("removida do perfil", "removed from profile"), "is-red"]);
  if (s.missing) tags.push([L("não apareceu no perfil", "not shown on profile"), "is-red"]);
  return tags.length ? tags.map(([text, cls]) => h("span", { key: text, className: `dmtt-act-tag ${cls}` }, text)) : null;
}
function ActRow({ s, name }) {
  const [open, setOpen] = React.useState(false);
  const live = actLive(s);
  const end = live ? Date.now() : s.endedAt || s.lastSeen;
  const listenMs = s.kind === "music" && s.approx ? s.tracks.reduce((m, t) => m + (t.ms || 0) * Math.max(1, t.repeat || 1), 0) : 0;
  const dur = s.src === "profile" && s.profile?.traits?.seconds ? s.profile.traits.seconds * 1000 : !s.approx && end ? end - s.startedAt : listenMs || null;
  const sub = s.kind === "music" ? (s.tracks.length ? L(`${s.tracks.length} ${plural(s.tracks.length, "faixa", "faixas")}`, `${s.tracks.length} ${plural(s.tracks.length, "track", "tracks")}`) : null) : s.details || s.state || null;
  return h("div", { className: `dmtt-cell ${open ? "is-open" : ""}` },
    h("button", { className: "dmtt-row dmtt-ss dmtt-act", onClick: () => setOpen(!open) },
      h("span", { className: "dmtt-ss-av" }, h(ActCover, { s, size: 36 })),
      h("span", { className: "dmtt-ss-main" },
        h("span", { className: "dmtt-ss-l1" }, h("b", null, name), h("span", { className: "dmtt-ss-dim" }, ACT_VERB[s.kind] || ""), h("span", { className: "dmtt-act-name" }, actTitle(s))),
        h("span", { className: "dmtt-ss-l2" },
          h("span", { className: "dmtt-num dmtt-ss-dim" }, s.approx ? L(`por volta das ${fmtHM(s.startedAt)}`, `around ${fmtHM(s.startedAt)}`) : `${fmtHM(s.startedAt)} → `),
          s.approx ? null : live ? h("span", { className: "dmtt-ss-now" }, L("agora", "now")) : h("span", { className: "dmtt-num dmtt-ss-dim" }, fmtHM(end)),
          sub ? h("span", { className: "dmtt-act-sub" }, sub) : null,
          h(ActTags, { s }))),
      h("span", { className: `dmtt-ss-dur ${live ? "is-live" : ""}` },
        h("span", { className: "dmtt-ss-v dmtt-num" }, dur != null ? `${listenMs && dur === listenMs ? "~" : ""}${fmtDur(dur)}` : "—"),
        h("span", { className: "dmtt-ss-c" }, s.kind === "music" ? L("ouvindo", "listening") : s.kind === "game" ? L("jogando", "playing") : L("duração", "length")))),
    open ? h("div", { className: "dmtt-ss-detail" },
      s.kind === "music" && s.tracks.length ? s.tracks.slice().reverse().map((t, i) => h("div", { key: i, className: "dmtt-act-track" },
        t.image ? h("img", { src: t.image, alt: "" }) : h("span", { className: "dmtt-act-track-ph" }),
        h("span", { className: "dmtt-act-track-tx" }, h("b", null, t.title), h("span", null, [t.artist, t.album].filter(Boolean).join(" · "))),
        h("span", { className: "dmtt-num dmtt-ss-dim" }, t.at ? fmtHM(t.at) : t.repeat > 1 ? `${t.repeat}x` : ""))) : null,
      s.kind !== "music" && (s.details || s.state) ? h("div", { className: "dmtt-ss-ev" }, h("span", null, [s.details, s.state].filter(Boolean).join(" · "))) : null,
      s.firstSeen && s.src === "live" && s.firstSeen - s.startedAt > 60000 ? h("div", { className: "dmtt-ss-ev dmtt-ss-dim" }, L(`O Lurk viu a partir das ${fmtHM(s.firstSeen)}; o início veio do Discord`, `Lurk saw it from ${fmtHM(s.firstSeen)}; the start time came from Discord`)) : null,
      s.profile ? h("div", { className: "dmtt-ss-ev dmtt-ss-dim" }, s.profile.removedAt ? L(`Estava no perfil e foi removida por volta das ${fmtHM(s.profile.removedAt)}`, `Was on the profile and got removed around ${fmtHM(s.profile.removedAt)}`) : L("Também aparece na atividade recente do perfil", "Also shows in the profile's recent activity")) : null,
      s.missing ? h("div", { className: "dmtt-ss-ev dmtt-ss-dim" }, L("O Lurk viu ao vivo, mas não entrou na atividade recente do perfil", "Lurk saw it live, but it never showed in the profile's recent activity")) : null) : null);
}
const unseenActs = (seen) => loadVip().acts.filter((s) => isVip(s.userId) && (s.startedAt || 0) > seen).length;
function ActivityFeed() {
  useBus(vipBus, settingsBus);
  useTicker(60000);
  const list = getVipList();
  const ids = Object.keys(list);
  const [who, setWho] = useNavState("actWho", "all");
  const [kind, setKind] = useNavState("actKind", "all");
  const [limit, setLimit] = React.useState(60);
  const all = loadVip().acts.filter((s) => ids.includes(s.userId) && (who === "all" || s.userId === who));
  const items = (kind === "all" ? all : all.filter((s) => (kind === "other" ? s.kind !== "game" && s.kind !== "music" : s.kind === kind))).sort((a, b) => b.startedAt - a.startedAt);
  const seen = seenSnap("vipHist:acts");
  if (!actOn() && !all.length) return h(Empty, { icon: "sparkle", title: L("Nenhum VIP com atividades ligadas", "No VIP has activities on") }, L("Ligue no perfil do VIP, em Registrar atividades, logo abaixo de Avisar quando.", "Turn it on in the VIP's profile, under Log activities, right below Notify me when."));
  const filter = ids.length <= 4
    ? h(Chips, { label: L("Pessoa", "Person"), value: who, onChange: setWho, options: [["all", L("Todos", "Everyone")], ...ids.map((id) => [id, nameOf(id, list[id])])] })
    : h("div", { className: "dmtt-row2" }, h("select", { className: "dmtt-select dmtt-select-wide", value: who, onChange: (e) => setWho(e.target.value) }, h("option", { value: "all" }, L("Todos os VIPs", "All VIPs")), ids.map((id) => h("option", { key: id, value: id }, nameOf(id, list[id])))));
  return h(React.Fragment, null,
    filter,
    h(Chips, { label: L("Tipo", "Type"), value: kind, onChange: setKind, options: [["all", L("Tudo", "All")], ["game", L("Jogos", "Games")], ["music", L("Música", "Music")], ["other", L("Outros", "Other")]] }),
    items.length ? h(DayList, { items: items.slice(0, limit), getTime: (s) => s.startedAt, render: (s) => h(Flash, { key: s.id, isNew: s.startedAt > seen }, h(ActRow, { s, name: nameOf(s.userId, list[s.userId] || {}) })) })
      : h(Empty, { icon: "sparkle", title: L("Nenhuma atividade ainda", "No activity yet") }, L("Jogos, músicas e o que mais aparecer no perfil dos VIPs entram aqui.", "Games, music and anything else on your VIPs' profiles show up here.")),
    items.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 60) }, L("Mostrar mais", "Show more")) : null);
}
let streamBeat = null;
function startLiveVoiceBeat() {
  clearInterval(liveVoiceBeat);
  liveVoiceBeat = setInterval(() => { if (vipVoice.size) safe(saveLiveVoice); }, 30000);
  clearInterval(streamBeat);
  streamBeat = setInterval(() => { streamTick().catch(() => {}); }, 60000);
  later(() => streamTick(), 8000);
}
function dropCutRecord(userId, joinedAt) {
  const d = loadVip();
  const i = (d.voice || []).findIndex((x) => x.userId === userId && x.joinedAt === joinedAt);
  if (i < 0) return null;
  const [rec] = d.voice.splice(i, 1);
  saveVipSoon("voice");
  return rec;
}
function finalizeLiveVoice(userId, x) {
  const rec = x?.rec;
  if (!rec?.joinedAt) return;
  const d = loadVip();
  const old = (d.voice || []).find((r) => r.userId === userId && r.joinedAt === rec.joinedAt);
  const end = Math.max(rec.joinedAt, x.seenAt || rec.joinedAt);
  if (old) {
    if (old.cut) { old.leftAt = Math.max(old.leftAt || 0, end); old.approxEnd = true; saveVipSoon("voice"); }
    return;
  }
  const peers = (rec.peers || []).map((id) => {
    const log = rec.peerLog?.[id] || {};
    const u = UserStore?.getUser?.(id);
    return { id, name: nameOf(id), username: u?.username || null, avatarURL: avatarOf(u, id), joinedAt: log.joinedAt || rec.joinedAt, leftAt: log.leftAt || null, already: !!log.already, stream: !!log.stream, video: !!log.video };
  });
  const out = { ...rec, peers, leftAt: end, cut: true, approxEnd: true };
  delete out.peerLog; delete out.now;
  d.voice = [out, ...(d.voice || [])].sort((a, b) => (b.joinedAt || 0) - (a.joinedAt || 0)).slice(0, limitOf("vipMaxVoice", 50));
  saveVipSoon("voice");
}
function resumeFromLive(userId, vs) {
  const live = getLiveVoice();
  const x = live[userId];
  if (!x?.rec) return null;
  const rec = x.rec;
  const sameSession = !!(vs.sessionId && x.sessionId && vs.sessionId === x.sessionId);
  const recent = Date.now() - (x.seenAt || 0) <= RESUME_GAP;
  if (rec.channelId !== vs.channelId || !(sameSession || recent)) return null;
  dropCutRecord(userId, rec.joinedAt);
  const present = new Set(usersInChannel(vs.channelId).filter((id) => id && id !== userId));
  const peerLog = { ...(rec.peerLog || {}) };
  for (const id of rec.peers || []) if (!present.has(id) && !peerLog[id]?.leftAt) peerLog[id] = { ...(peerLog[id] || { joinedAt: rec.joinedAt }), leftAt: x.seenAt || Date.now(), approx: true };
  for (const id of present) {
    if (!peerLog[id]) peerLog[id] = { joinedAt: Date.now(), leftAt: null, already: true };
    else if (peerLog[id].leftAt) peerLog[id] = { ...peerLog[id], leftAt: null };
    notePeerUse(peerLog[id], id);
  }
  const sess = { ...rec, peers: new Set([...(rec.peers || []), ...present]), peerLog, events: rec.events || [], resumedAt: Date.now() };
  delete sess.leftAt; delete sess.cut;
  sess.limit = Number(safe(() => ChannelStore?.getChannel?.(vs.channelId)?.userLimit)) || rec.limit || 0;
  return sess;
}
function reconcileLiveVoice() {
  const live = getLiveVoice();
  for (const [id, x] of Object.entries(live)) {
    const cur = vipVoice.get(id);
    if (cur && cur.joinedAt === x?.rec?.joinedAt) continue;
    safe(() => finalizeLiveVoice(id, x));
  }
  safe(saveLiveVoice);
}
function resumeVoice(userId, vs) {
  const d = loadVip();
  const list = d.voice || [];
  const i = list.findIndex((x) => x.userId === userId);
  if (i < 0) return null;
  const prev = list[i];
  if (prev.channelId !== vs.channelId || Date.now() - (prev.leftAt || 0) > RESUME_GAP) return null;
  list.splice(i, 1);
  saveVipSoon("voice");
  const present = new Set(usersInChannel(vs.channelId).filter((id) => id && id !== userId));
  const peerLog = {};
  for (const p of prev.peers || []) peerLog[p.id] = { joinedAt: p.joinedAt || prev.joinedAt, leftAt: present.has(p.id) ? null : (p.leftAt || prev.leftAt), already: !!p.already, stream: !!p.stream, video: !!p.video };
  for (const id of present) { if (!peerLog[id]) peerLog[id] = { joinedAt: Date.now(), leftAt: null, already: true }; notePeerUse(peerLog[id], id); }
  const sess = { ...prev, peers: new Set([...(prev.peers || []).map((p) => p.id), ...present]), peerLog, events: prev.events || [] };
  delete sess.leftAt; delete sess.cut;
  sess.limit = Number(safe(() => ChannelStore?.getChannel?.(vs.channelId)?.userLimit)) || prev.limit || 0;
  return sess;
}
function openVoice(userId, vs, already) {
  const resumed = already ? (safe(() => resumeFromLive(userId, vs)) || resumeVoice(userId, vs)) : null;
  if (resumed) {
    const n = resumed.events.length;
    applyVoiceFlags(resumed, vs);
    resumed.events.length = n;
    resumed.sessionId = vs.sessionId || resumed.sessionId || null;
    vipVoice.set(userId, resumed);
    vipBus.emit();
    saveLiveVoiceSoon();
    return resumed;
  }
  const now = Date.now();
  const present = usersInChannel(vs.channelId).filter((id) => id !== userId && id !== undefined);
  const lastLeft = loadVip().voice.find((x) => x.userId === userId)?.leftAt || 0;
  const real = already && vs.connectedAt && now - vs.connectedAt > 5000 && vs.connectedAt >= lastLeft ? vs.connectedAt : null;
  const sess = {
    userId, ...placeOf(vs.guildId, vs.channelId), joinedAt: real || now, already: !!already && !real, ...(real ? { byDiscord: true } : {}),
    peers: new Set(present),
    peerLog: Object.fromEntries(present.map((id) => { const l = { joinedAt: now, leftAt: null, already: true }; notePeerUse(l, id); return [id, l]; })),
    events: [],
    muted: false, deafened: false, streamed: false, video: false,
    limit: Number(safe(() => ChannelStore?.getChannel?.(vs.channelId)?.userLimit)) || 0,
  };
  applyVoiceFlags(sess, vs);
  sess.events = [];
  sess.initial = { muted: sess.now.muted, deafened: sess.now.deafened, streamed: sess.now.streamed, video: sess.now.video };
  sess.sessionId = vs.sessionId || null;
  vipVoice.set(userId, sess);
  saveLiveVoiceSoon();
  vipBus.emit();
  safe(() => updateSnipeBadge());
  return sess;
}
const comboSeen = new Set();
const callWithOf = (uid) => getVipList()[uid]?.callWith || {};
function toggleCallWith(uid, pid) {
  const cur = { ...callWithOf(uid) };
  if (cur[pid]) delete cur[pid]; else cur[pid] = { name: nameOf(pid), at: Date.now() };
  setVip(uid, { callWith: cur });
  if (cur[pid]) safe(() => checkCallCombos(uid));
}
function checkCallCombos(uid) {
  const v = vipVoice.get(uid);
  const cw = callWithOf(uid);
  if (!v || !Object.keys(cw).length) return;
  const here = new Set(usersInChannel(v.channelId));
  const s = getSettings();
  for (const pid of Object.keys(cw)) {
    if (!here.has(pid)) continue;
    const key = `${uid}:${v.joinedAt}:${pid}`;
    if (comboSeen.has(key)) continue;
    comboSeen.add(key);
    notify({
      title: L("Lista VIP", "VIP list"), text: L(`${nameOf(uid)} está em call com ${nameOf(pid, cw[pid])}: ${placeLabel(v)}`, `${nameOf(uid)} is in a call with ${nameOf(pid, cw[pid])}: ${placeLabel(v)}`),
      icon: avatarOf(UserStore?.getUser?.(uid), uid), onClick: () => openVip(uid), toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound,
    });
  }
}
function callCompanions(vipId) {
  const map = new Map();
  const add = (p, s, end, at) => {
    if (!p?.id || p.id === vipId) return;
    const from = Math.max(p.joinedAt || s.joinedAt, s.joinedAt);
    const to = Math.min(p.leftAt || end, end);
    const c = map.get(p.id) || { id: p.id, name: p.name || null, username: p.username || null, avatarURL: p.avatarURL || null, calls: 0, ms: 0, lastAt: 0, names: new Set(), usernames: new Set() };
    c.calls++; c.ms += Math.max(0, to - from); c.lastAt = Math.max(c.lastAt, at);
    if (p.name) { c.name = c.name || p.name; c.names.add(p.name); }
    if (p.username) c.usernames.add(p.username);
    if (p.avatarURL && !c.avatarURL) c.avatarURL = p.avatarURL;
    map.set(p.id, c);
  };
  for (const s of (loadVip().voice || [])) if (s.userId === vipId) for (const p of s.peers || []) add(p, s, s.leftAt, s.joinedAt);
  const live = vipVoice.get(vipId);
  if (live) for (const pid of live.peers) add({ id: pid, joinedAt: live.peerLog?.[pid]?.joinedAt, leftAt: live.peerLog?.[pid]?.leftAt }, live, Date.now(), Date.now());
  return [...map.values()].map((c) => ({ ...c, names: [...c.names], usernames: [...c.usernames] })).sort((a, b) => b.calls - a.calls || b.ms - a.ms);
}
function syncVipVoice() {
  if (!getSettings().vipTrackVoice || !VoiceStateStore) return;
  let changed = false;
  for (const id of Object.keys(getVipList())) {
    const vs = normVS(safe(() => VoiceStateStore.getVoiceStateForUser(id)));
    const cid = vs?.channelId || null;
    const cur = vipVoice.get(id);
    if ((cur?.channelId || null) === cid) { if (cur && vs) { applyVoiceFlags(cur, vs); safe(() => checkInvisible(id, "voice", placeLabel(cur))); if (safe(() => reconcilePeers(cur))) changed = true; } continue; }
    if (cur) closeVoice(id);
    if (cid) { openVoice(id, { ...vs, userId: id }, true); safe(() => checkInvisible(id, "voice", null)); }
    changed = true;
  }
  if (changed) vipBus.emit();
  if (afterWatch.size) safe(() => checkAfterWatchStore());
  for (const id of vipVoice.keys()) safe(() => checkCallCombos(id));
}
function closeVoice(userId, cut) {
  const v = vipVoice.get(userId);
  if (!v) return;
  vipVoice.delete(userId);
  const d = loadVip();
  v.final = v.now ? { muted: !!v.now.muted, deafened: !!v.now.deafened, streamed: !!v.now.streamed, video: !!v.now.video } : null;
  delete v.now;
  const end = Date.now();
  const peers = [...v.peers].map((id) => {
    const u = UserStore?.getUser?.(id);
    const log = v.peerLog?.[id] || {};
    return { id, name: nameOf(id), username: u?.username || null, avatarURL: avatarOf(u, id), joinedAt: log.joinedAt || v.joinedAt, leftAt: log.leftAt || null, already: !!log.already, stream: !!log.stream, video: !!log.video };
  });
  delete v.peerLog;
  const rec = { ...v, peers, leftAt: end, cut: !!cut };
  if (!cut) { const live = getLiveVoice(); if (live[userId]) { delete live[userId]; Data.save(k("vipVoiceLive"), live); } }
  d.voice = [rec, ...(d.voice || [])].slice(0, limitOf("vipMaxVoice", 50));
  saveVipSoon("voice");
  if (!cut) safe(() => startAfterWatch(rec));
}
const AFTER_WATCH = 3 * 60000;
const afterWatch = new Map();
function startAfterWatch(rec) {
  if (!rec?.channelId) return;
  const here = new Set(usersInChannel(rec.channelId));
  if (!(rec.peers || []).some((p) => !p.leftAt && here.has(p.id))) return;
  rec.watchUntil = rec.leftAt + AFTER_WATCH;
  const key = `${rec.userId}:${rec.joinedAt}`;
  afterWatch.set(key, rec);
  later(() => finishAfterWatch(key), AFTER_WATCH + 1000);
}
function checkAfterWatch(uid, channelId) {
  for (const [key, rec] of [...afterWatch]) {
    if (Date.now() > rec.watchUntil) { finishAfterWatch(key); continue; }
    if (vipVoice.get(rec.userId)?.channelId === rec.channelId) { finishAfterWatch(key, true); continue; }
    if (channelId === rec.channelId) continue;
    const p = (rec.peers || []).find((x) => x.id === uid);
    if (!p || p.leftAt) continue;
    p.leftAt = Date.now();
    p.leftAfterVip = p.leftAt - rec.leftAt;
    saveVipSoon("voice");
    vipBus.emit();
  }
}
function checkAfterWatchStore() {
  for (const [key, rec] of [...afterWatch]) {
    if (Date.now() > rec.watchUntil) { finishAfterWatch(key); continue; }
    if (vipVoice.get(rec.userId)?.channelId === rec.channelId) { finishAfterWatch(key, true); continue; }
    const here = new Set(usersInChannel(rec.channelId));
    let ch = false;
    for (const p of rec.peers || []) {
      if (p.leftAt || here.has(p.id)) continue;
      p.leftAt = Date.now(); p.leftAfterVip = p.leftAt - rec.leftAt; p.approxLeft = !isLiveGuild(rec.guildId); ch = true;
    }
    if (ch) { saveVipSoon("voice"); vipBus.emit(); }
  }
}
function finishAfterWatch(key, cancelled) {
  const rec = afterWatch.get(key);
  if (!rec) return;
  afterWatch.delete(key);
  if (!cancelled) {
    const here = new Set(usersInChannel(rec.channelId));
    const at = Math.min(Date.now(), rec.watchUntil);
    rec.watchLive = isLiveGuild(rec.guildId);
    for (const p of rec.peers || []) {
      if (p.leftAt) continue;
      if (here.has(p.id)) { if (rec.watchLive) p.stayedAfter = true; }
      else { p.leftAt = at; p.leftAfterVip = at - rec.leftAt; p.approxLeft = true; }
    }
  }
  rec.watchDone = true;
  saveVipSoon("voice");
  vipBus.emit();
}
function initVoiceFor(id) {
  if (!getSettings().vipTrackVoice) return;
  const vs = normVS(safe(() => VoiceStateStore?.getVoiceStateForUser?.(id)));
  if (vs?.channelId) { openVoice(id, { ...vs, userId: id }, true); safe(() => checkInvisible(id, "voice", null)); }
}
function initVoice() {
  vipVoice.clear();
  for (const id of Object.keys(getVipList())) initVoiceFor(id);
  safe(() => reconcileLiveVoice());
  startLiveVoiceBeat();
}

function normVS(vs) {
  if (!vs) return null;
  const pick = (a, b) => (vs[a] !== undefined ? vs[a] : vs[b]);
  const channelId = pick("channelId", "channel_id") || null;
  const guildId = pick("guildId", "guild_id") || null;
  return {
    userId: pick("userId", "user_id"),
    channelId: channelId && isIgnoredPlace(channelId, guildId) ? null : channelId,
    guildId,
    mute: !!vs.mute, deaf: !!vs.deaf,
    selfMute: !!pick("selfMute", "self_mute"), selfDeaf: !!pick("selfDeaf", "self_deaf"),
    selfStream: !!pick("selfStream", "self_stream"), selfVideo: !!pick("selfVideo", "self_video"),
    sessionId: pick("sessionId", "session_id") || null,
    connectedAt: connectedMs(pick("connectedAt", "connected_at")),
  };
}
function connectedMs(v) {
  const raw = v instanceof Date ? v.getTime() : typeof v === "string" && !/^\d+$/.test(v) ? Date.parse(v) : Number(v);
  const ms = raw > 0 && raw < 1e11 ? raw * 1000 : raw;
  return ms > Date.now() - 7 * DAY && ms <= Date.now() + 60000 ? Math.min(ms, Date.now()) : null;
}

function mergedVS(raw) {
  const n = normVS(raw);
  if (!n?.userId) return n;
  const st = normVS(safe(() => VoiceStateStore?.getVoiceStateForUser?.(n.userId)));
  if (st && (st.channelId || null) === (n.channelId || null)) return st;
  return n;
}
const liveVoiceAt = new Map();
const isLiveGuild = (gid) => !gid || Date.now() - (liveVoiceAt.get(gid) || 0) < 10 * 60000;
const passiveDiag = { n: 0, last: 0, gaps: [] };
function onPassiveUpdate(a) {
  const now = Date.now();
  if (passiveDiag.last) passiveDiag.gaps = [now - passiveDiag.last, ...passiveDiag.gaps].slice(0, 20);
  passiveDiag.n++; passiveDiag.last = now;
  if (passiveDiag.n % 10 === 1) { diag.passive = { n: passiveDiag.n, type: a?.type || null, keys: Object.keys(a || {}).slice(0, 12), gapsS: passiveDiag.gaps.map((g) => Math.round(g / 1000)) }; saveDiag(); }
  later(() => syncVipVoice(), 0);
}
function reconcilePeers(v) {
  const here = new Set(usersInChannel(v.channelId).filter((id) => id && id !== v.userId));
  const log = (v.peerLog ||= {});
  let ch = false;
  for (const id of here) {
    v.peers.add(id);
    if (!log[id] || log[id].leftAt) { log[id] = { joinedAt: log[id]?.joinedAt || Date.now(), leftAt: null, rejoined: !!log[id] }; ch = true; }
  }
  for (const [id, l] of Object.entries(log)) if (!l.leftAt && !here.has(id)) { l.leftAt = Date.now(); ch = true; }
  return ch;
}
function onVoiceStates(action) {
  healthMark("voice");
  for (const raw of action?.voiceStates || []) { const g = raw?.guildId || raw?.guild_id; if (g) liveVoiceAt.set(g, Date.now()); }
  if (!diag.voiceSample && action?.voiceStates?.[0]) { diag.voiceSample = Object.keys(action.voiceStates[0]); saveDiag(); }
  const list = action?.voiceStates || [];
  later(() => { processVoiceStates(list); safe(() => processMyCall(list)); }, 0);
}
function processVoiceStates(list) {
  try {
    if (!getSettings().vipTrackVoice) return;
    const s = getSettings();
    for (const raw of list) {
      const vs = mergedVS(raw);
      const uid = vs?.userId;
      if (!uid) continue;
      if (afterWatch.size) safe(() => checkAfterWatch(uid, vs.channelId || null));
      for (const v of vipVoice.values()) {
        if (uid === v.userId) continue;
        const log = (v.peerLog ||= {});
        if (vs.channelId && vs.channelId === v.channelId) {
          vipBus.emit();
          v.peers.add(uid);
          if (!log[uid] || log[uid].leftAt) log[uid] = { ...(log[uid] || {}), joinedAt: log[uid]?.joinedAt || Date.now(), leftAt: null, rejoined: !!log[uid] };
          if (vs.selfStream) log[uid].stream = true;
          if (vs.selfVideo) log[uid].video = true;
        } else if (log[uid] && !log[uid].leftAt) {
          log[uid].leftAt = Date.now();
          vipBus.emit();
        }
      }
      if (!isVip(uid)) continue;
      const cur = vipVoice.get(uid);
      if ((cur?.channelId || null) !== (vs.channelId || null)) {
        if (cur) closeVoice(uid);
        if (vs.channelId) {
          const v = openVoice(uid, vs, false);
          safe(() => checkInvisible(uid, "voice", placeLabel(v)));
          if (vipFlag(uid, "notifyVoice")) {
            notify({
              title: L("Lista VIP", "VIP list"), text: L(`${nameOf(uid)} entrou em call: ${placeLabel(v)}${v.peers.size ? ` (com ${v.peers.size} ${plural(v.peers.size, "pessoa", "pessoas")})` : ""}`, `${nameOf(uid)} joined a call: ${placeLabel(v)}${v.peers.size ? ` (with ${v.peers.size} ${plural(v.peers.size, "person", "people")})` : ""}`),
              icon: avatarOf(UserStore?.getUser?.(uid), uid), onClick: () => jumpTo(v.guildId, v.channelId),
              toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound,
            });
          }
        }
      } else if (cur) {
        applyVoiceFlags(cur, vs);
        for (const pid of usersInChannel(cur.channelId)) {
          if (pid === uid) continue;
          cur.peers.add(pid);
          (cur.peerLog ||= {})[pid] ||= { joinedAt: Date.now(), leftAt: null };
          notePeerUse(cur.peerLog[pid], pid);
        }
        vipBus.emit();
      }
    }
  } catch (e) { Logger.error("VOICE", e); }
}
function notePeerUse(log, pid) {
  const f = liveFlagsOf(pid);
  if (!log || !f) return;
  if (f.streamed) log.stream = true;
  if (f.video) log.video = true;
}
function applyVoiceFlags(sess, vs) {
  if (vipVoice.get(sess.userId) === sess) saveLiveVoiceSoon();
  const prev = sess.now || { muted: false, deafened: false, streamed: false, video: false };
  sess.now = { muted: !!(vs.selfMute || vs.mute), deafened: !!(vs.selfDeaf || vs.deaf), streamed: !!vs.selfStream, video: !!vs.selfVideo };
  for (const f of Object.keys(sess.now)) {
    if (sess.now[f] !== !!prev[f]) (sess.events ||= []).push({ at: Date.now(), flag: f, on: sess.now[f] });
  }
  sess.muted ||= sess.now.muted;
  sess.deafened ||= sess.now.deafened;
  sess.streamed ||= sess.now.streamed;
  sess.video ||= sess.now.video;
}

const profileFetchedAt = new Map();
const vipProfileQueue = [];
let vipProfileBusy = false;
function ensureProfile(uid) {
  if (!ProfileActions) return;
  if (Date.now() - (profileFetchedAt.get(uid) || 0) < 6 * 3600000) return;
  profileFetchedAt.set(uid, Date.now());
  if (!vipProfileQueue.includes(uid)) vipProfileQueue.push(uid);
  runVipProfileQueue();
}
async function runVipProfileQueue() {
  if (vipProfileBusy) return;
  vipProfileBusy = true;
  while (vipProfileQueue.length && lurkAlive) {
    const uid = vipProfileQueue.shift();
    const s = getSettings();
    if (!s.vipTrackServers || !s.vipSubscribeTyping || !isVip(uid)) continue;
    try { await ProfileActions.fetchProfile(uid, { withMutualGuilds: true }); } catch {}
    if (vipProfileQueue.length) await new Promise((r) => setTimeout(r, 5000 + Math.random() * 5000));
  }
  if (!lurkAlive) vipProfileQueue.length = 0;
  vipProfileBusy = false;
}
function migrateServerTyping() {
  if (Data.load("serverTypingOff")) return;
  if (getSettings().vipTrackServers) setSetting("vipTrackServers", false);
  Data.save("serverTypingOff", Date.now());
}
function mutualGuildIds(uid) {
  const ids = new Set();
  for (const g of safe(() => UserProfileStore?.getMutualGuilds?.(uid)) || []) { const id = g?.guild?.id || g?.id; if (id) ids.add(id); }
  if (!ids.size) {
    const guilds = safe(() => GuildStore?.getGuilds?.()) || {};
    for (const gid of Object.keys(guilds)) if (safe(() => GuildMemberStore?.isMember?.(gid, uid))) ids.add(gid);
  }
  return [...ids];
}
function subscribeVipGuilds() {
  try {
    const s = getSettings();
    if (!s.vipTrackServers || !s.vipSubscribeTyping) return;
    const vips = Object.keys(getVipList());
    if (!vips.length) return;
    const gids = new Set();
    for (const id of vips) { ensureProfile(id); mutualGuildIds(id).forEach((g) => gids.add(g)); }
    const sock = safe(() => GatewayModule?.getSocket?.());
    diag.subscribe = { socket: !!sock, guilds: gids.size, at: new Date().toISOString() };
    if (sock && typeof sock.send === "function" && gids.size) {
      const subscriptions = {};
      for (const g of gids) if (!isIgnoredGuild(g)) subscriptions[g] = { typing: true };
      sock.send(37, { subscriptions });
      diag.subscribe.sent = true;
    }
    saveDiag();
  } catch (e) { diag.subscribe = { error: String(e?.message || e) }; saveDiag(); }
}
function scheduleSubscribe() {
  later(subscribeVipGuilds, 1500);
  later(subscribeVipGuilds, 8000);
}

const BACKUP_FILE = "LurkBackup";
const BACKUP_EXTRA = ["vipNotes", "vipDates", "vipDaily", "vipOnline", "vipProfileLog", "vipIdentity", "vipReactions", "vipReplies", "vipFreq", "vipFreqX", "vipRemoved", "vipGuilds", "profileWatch", "profileWatchSnap", "removedFriends", "declinedReqs", "reqDeclinedSent", "spamGuilds", "spamSticky", "contactBook", "profileMedia", "streamShots", "archives", "seenMap", "uptime"];
const getBackups = () => safe(() => RawData.load(BACKUP_FILE, `list_${myId()}`)) || [];
function collectBackup() {
  flushVip(); flushMentions(); flushCalls();
  const v = loadVip(), m = loadMentions(), c = loadCalls();
  return {
    format: "Lurk-backup", v: 1, at: Date.now(), plugin: VERSION, account: myId(),
    data: {
      settings: Data.load("settings") || {}, history: Data.load(k("history")) || [], ignored: Data.load(k("ignored")) || null,
      vip: Data.load(k("vip")) || {}, reqCanceled: Data.load(k("reqCanceled")) || [], reqPending: Data.load(k("reqPending")) || {},
      vipEvents: v.events, vipMessages: v.messages, vipVoice: v.voice, mentions: m.events,
      calls: c.sessions, callTotals: c.totals, firstContacts: Data.load(k("firstContacts")) || [], knownContacts: Data.load(k("knownContacts")) || [],
      vipActs: v.acts, extra: Object.fromEntries(BACKUP_EXTRA.map((key) => [key, Data.load(k(key))]).filter(([, val]) => val !== undefined && val !== null)),
    },
  };
}
function runBackup(force) {
  const s = getSettings();
  if (!force && !s.backupEnabled) return false;
  const list = getBackups();
  if (!force && list[0] && Date.now() - list[0].at < Math.max(1, Number(s.backupDays) || 7) * DAY) return false;
  const b = collectBackup();
  RawData.save(BACKUP_FILE, `list_${myId()}`, [b, ...list].slice(0, Math.max(1, Number(s.backupKeep) || 3)));
  backupBus.emit();
  return true;
}
function restoreBackup(b) {
  if (!b?.data || (b.format !== "Lurk-backup" && b.format !== "DMTypingTracker-backup")) throw new Error(L("Esse arquivo não é um backup do Lurk.", "This file isn't a Lurk backup."));
  runBackup(true);
  const D = b.data, me = myId();
  if (D.settings) Data.save("settings", D.settings);
  Data.save(k("history"), D.history || []);
  if (D.ignored) Data.save(k("ignored"), D.ignored);
  Data.save(k("vip"), D.vip || {});
  Data.save(k("reqCanceled"), D.reqCanceled || []);
  Data.save(k("reqPending"), D.reqPending || {});
  RawData.save(VIP_FILES.events, `events_${me}`, D.vipEvents || []);
  RawData.save(VIP_FILES.messages, `messages_${me}`, D.vipMessages || []);
  RawData.save(VIP_FILES.voice, `voice_${me}`, D.vipVoice || []);
  if (Array.isArray(D.vipActs)) RawData.save(VIP_FILES.acts, `acts_${me}`, D.vipActs);
  for (const [key, val] of Object.entries(D.extra || {})) if (BACKUP_EXTRA.includes(key)) Data.save(k(key), val);
  reactCache = freqCache = freqXCache = replyCache = seenMapCache = gapMemo = null;
  RawData.save(MENTION_FILE, `events_${me}`, D.mentions || []);
  RawData.save(CALL_FILE, `sessions_${me}`, D.calls || []);
  RawData.save(CALL_FILE, `totals_${me}`, D.callTotals || totalsFromSessions(D.calls || []));
  Data.save(k("firstContacts"), D.firstContacts || []);
  if (D.knownContacts) Data.save(k("knownContacts"), D.knownContacts);
  callData.owner = null; callData.dirty = false;
  settingsCache = null; historyCache = null; vipData.owner = null; vipData.dirty.clear(); mentionData.owner = null; mentionData.dirty = false;
  loadVip(); loadMentions(); loadCalls(); enforceLimits(); initPresenceCache(); initVoice(); initKnownContacts();
  [historyBus, vipBus, reqBus, mentionBus, settingsBus, backupBus, callBus].forEach((b2) => b2.emit());
  updateBadge();
}

const FLASH_GAP = 3 * 60000;
const flashWatch = new Map();
const fmtGap = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? `${s}s` : `${Math.floor(s / 60)} min${s % 60 ? ` e ${s % 60}s` : ""}`; };
const fmtGapEn = (ms) => { const s = Math.round(ms / 1000); return s < 60 ? `${s}s` : `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60}s` : ""}`; };
function armFlash(key, sess) {
  clearTimeout(flashWatch.get(key)?.timer);
  flashWatch.set(key, { channelId: sess.channelId, userId: sess.userId, lastTypingAt: sess.lastTypingAt, timer: setTimeout(() => flashWatch.delete(key), FLASH_GAP) });
}
function checkFlash(key) {
  const w = flashWatch.get(key);
  if (!w) return;
  clearTimeout(w.timer);
  flashWatch.delete(key);
  const gap = Date.now() - w.lastTypingAt;
  if (gap > TYPING_TIMEOUT && gap <= FLASH_GAP) safe(() => notifyFlash(w, gap));
}
function notifyFlash(sess, gap) {
  const s = getSettings();
  if (isIgnoredUser(sess.userId) || isIgnoredPlace(sess.channelId)) return;
  const ch = ChannelStore?.getChannel?.(sess.channelId);
  const isGroup = ch?.type === 3;
  const name = nameOf(sess.userId);
  const where = isGroup ? L(` em ${channelLabel(ch)}`, ` in ${channelLabel(ch)}`) : "";
  notify({
    title: L("Digitação relâmpago", "Flash typing"),
    text: L(`${name} apareceu digitando só por um instante${where} e mandou a mensagem ${fmtGap(gap)} depois, sem aparecer digitando de novo. Provavelmente está escondendo a digitação.`, `${name} showed up typing for just a moment${where} and sent the message ${fmtGapEn(gap)} later without showing as typing again. They're probably hiding their typing.`),
    icon: avatarOf(UserStore?.getUser?.(sess.userId), sess.userId),
    onClick: () => openDM(sess.channelId, sess.userId, isGroup),
    toast: s.flashToast, desktop: s.flashDesktop, sound: s.flashSound,
  });
}
function endSession(key, register, why) {
  const sess = sessions.get(key);
  if (!sess) return;
  clearTimeout(sess.timer);
  sessions.delete(key);
  liveBus.emit();
  if (register && sess.kind !== "guild" && sess.signals === 1) armFlash(key, sess);
  if (!register) return;
  try { registerSession(sess, key); } catch (e) { Logger.error("TYPING_END", e); }
}
function registerSession(sess, key) {
  if (sess.kind === "dm" || sess.kind === "unknown") safe(() => checkFirstContact(sess));

  const s = getSettings();
  if ((sess.lastTypingAt - sess.startedAt) / 1000 < (Number(s.minDuration) || 0)) return;

  const u = UserStore?.getUser?.(sess.userId);
  const ch = ChannelStore?.getChannel?.(sess.channelId);
  let isRequest = false;
  try { isRequest = !!MessageRequestStore?.isMessageRequest?.(sess.channelId); } catch {}

  const identity = {
    username: u?.username ?? null,
    globalName: u?.globalName ?? u?.global_name ?? null,
    avatarURL: avatarOf(u, sess.userId),
    channelType: sess.kind === "guild" ? "guild" : ch ? (ch.type === 3 ? "group" : "dm") : sess.kind,
    groupName: ch?.type === 3 ? channelLabel(ch) : null,
    ...(sess.kind === "guild" ? guildInfo(ch) : {}),
    isFriend: isFriendOf(sess.userId),
    isMessageRequest: isRequest,
  };
  const attempt = { startedAt: sess.startedAt, lastTypingAt: sess.lastTypingAt, signals: sess.signals, presence: sess.presence, presenceEnd: sess.presenceEnd };

  const hist = getHistory();
  const idx = hist.findIndex((r) => r.userId === sess.userId && r.channelId === sess.channelId);
  const prev = idx >= 0 ? hist[idx] : null;
  const mergeMs = (Number(s.mergeWindow) || 0) * 1000;
  let rec, merged = false;

  if (prev && prev.status === "not_sent" && mergeMs > 0 && sess.startedAt - prev.lastTypingAt <= mergeMs) {
    rec = { ...prev, ...identity, attempts: [...attemptsOf(prev), attempt], lastTypingAt: attempt.lastTypingAt, signals: (prev.signals || 0) + attempt.signals };
    merged = true;
    saveHistory(trim([rec, ...hist.filter((_, i) => i !== idx)]));
  } else {
    rec = {
      v: 2, id: `${sess.startedAt}-${sess.userId}`, userId: sess.userId, channelId: sess.channelId, ...identity,
      startedAt: sess.startedAt, lastTypingAt: sess.lastTypingAt, signals: sess.signals, attempts: [attempt],
      status: "not_sent", sentLaterAt: null,
    };
    saveHistory(trim([rec, ...hist]));
  }

  const win = Math.max(0, Number(s.sentLaterWindow) || 0) * 60000;
  const old = pendingSent.get(key);
  if (old) clearTimeout(old.timer);
  pendingSent.delete(key);
  if (win > 0) pendingSent.set(key, { recordId: rec.id, timer: setTimeout(() => pendingSent.delete(key), win) });

  if (!merged || s.notifyEachAttempt) {
    const n = attemptsOf(rec).length;
    const where = whereOf(rec);
    notify({
      title: L("Digitou e apagou", "Typed & quit"),
      text: L(`${displayName(rec)} digitou ${fmtRange(recordRange(rec))}${where ? ` em ${where}` : " pra você"} e não enviou${n > 1 ? ` (${n} tentativas)` : ""}`, `${displayName(rec)} typed ${fmtRange(recordRange(rec))}${where ? ` in ${where}` : " to you"} and didn't send${n > 1 ? ` (${n} attempts)` : ""}`),
      icon: rec.avatarURL,
      onClick: () => (rec.channelType === "guild" ? jumpTo(rec.guildId, rec.channelId) : openDM(rec.channelId, rec.userId, rec.channelType === "group")),
      toast: s.notifyToast, desktop: s.notifyDesktop, sound: s.notifySound,
    });
  }
}

const presenceCache = new Map();
const DEV_CONFIRM = 60000;
const devLogged = new Map();
const devPending = new Map();
const devKey = (list) => [...new Set(list || [])].sort().join(",");
function lastLoggedDevices(id, status) {
  const e = loadVip().events.find((x) => x.userId === id && x.type === "presence");
  if (!e || e.to !== status) return null;
  const last = e.devChanges?.[e.devChanges.length - 1];
  const list = last ? last.devices : e.devices;
  return Array.isArray(list) && list.length ? list.slice() : null;
}
function devDiag(id, p) {
  const raw = safe(() => PresenceStore.getClientStatus?.(id)) || safe(() => PresenceStore.getState?.()?.clientStatuses?.[id]) || null;
  const prev = diag.vipDevices?.[id];
  if (prev && JSON.stringify(prev.raw) === JSON.stringify(raw) && prev.status === p.status) return;
  (diag.vipDevices ||= {})[id] = { at: new Date().toISOString(), status: p.status, raw, logged: devLogged.get(id) || null, pending: devPending.get(id)?.key || null };
  saveDiag();
}
function devObserve(id, p) {
  safe(() => devDiag(id, p));
  if (!isOnlineStatus(p.status) || !p.devices?.length) { const t = devPending.get(id); if (t) { clearTimeout(t.timer); devPending.delete(id); } return; }
  if (!devLogged.has(id)) { const last = safe(() => lastLoggedDevices(id, p.status)); devLogged.set(id, last || p.devices.slice()); if (!last) return; }
  const key = devKey(p.devices);
  if (key === devKey(devLogged.get(id))) { const t = devPending.get(id); if (t) { clearTimeout(t.timer); devPending.delete(id); } return; }
  if (devPending.get(id)?.key === key) return;
  clearTimeout(devPending.get(id)?.timer);
  devPending.set(id, { key, timer: setTimeout(() => devConfirm(id, key), DEV_CONFIRM) });
}
function devConfirm(id, key) {
  devPending.delete(id);
  const p = rawPresence(id);
  if (!p || !isOnlineStatus(p.status) || !isVip(id) || devKey(p.devices) !== key) return;
  const from = devLogged.get(id) || [];
  if (devKey(from) === key) return;
  devLogged.set(id, p.devices.slice());
  const d = loadVip();
  const open = d.events.find((x) => x.userId === id && x.type === "presence");
  if (!open || open.to !== p.status) return;
  (open.devChanges ||= []).push({ at: Date.now(), from: from.slice(), devices: p.devices.slice() });
  if (open.devChanges.length > 20) open.devChanges = open.devChanges.slice(-20);
  saveVipSoon("events");
}
function foldDeviceEvents() {
  const d = loadVip();
  if (!d.events.some((e) => e.type === "device")) return;
  const out = [];
  for (let i = 0; i < d.events.length; i++) {
    const e = d.events[i];
    if (e.type !== "device") { out.push(e); continue; }
    const open = d.events.slice(i + 1).find((x) => x.userId === e.userId && x.type === "presence");
    if (open && open.to === e.status) (open.devChanges ||= []).unshift({ at: e.at, from: e.from || [], devices: e.devices || [] });
  }
  for (const e of out) if (e.devChanges?.length > 1) e.devChanges.sort((a, b) => a.at - b.at);
  d.events = out;
  saveVipSoon("events");
}
function DeviceTrail({ e }) {
  const ch = e.devChanges;
  if (!ch?.length) return e.devices?.length ? h(Devices, { devices: e.devices }) : null;
  const last = ch[ch.length - 1];
  return h("span", { className: "dmtt-devchange", title: ch.map((c) => `${fmtHM(c.at)} · ${deviceChangeText(c)}`).join("\n") },
    h(Devices, { devices: e.devices }), h("span", { className: "dmtt-devchange-arrow" }, "→"), h(Devices, { devices: last.devices }),
    h("span", { className: "dmtt-devchange-at" }, L(`às ${fmtHM(last.at)}`, `at ${fmtHM(last.at)}`)));
}
const deviceTrailText = (e) => {
  const ch = e.devChanges;
  if (!ch?.length) return e.devices?.length ? fmtDevices(e.devices) : null;
  return ch.reduce((acc, c) => `${acc} → ${fmtDevices(c.devices)} ${L("às", "at")} ${fmtHM(c.at)}`, fmtDevices(e.devices));
};
const DEV_WORD = labelMap(
  { desktop: "PC", mobile: "celular", web: "navegador", embedded: "console", vr: "VR" },
  { desktop: "desktop", mobile: "mobile", web: "browser", embedded: "console", vr: "VR" });
function deviceChangeText(e) {
  const from = new Set(e.from || []), to = new Set(e.devices || []);
  const added = [...to].filter((d) => !from.has(d)), removed = [...from].filter((d) => !to.has(d));
  const w = (list) => list.map((d) => DEV_WORD[d] || d).join(L(" e ", " and "));
  if (added.length && removed.length) return L(`Trocou do ${w(removed)} pro ${w(added)}`, `Switched from ${w(removed)} to ${w(added)}`);
  if (added.length) return L(`Entrou também pelo ${w(added)}`, `Also came on from ${w(added)}`);
  if (removed.length) return L(`Saiu do ${w(removed)}`, `Left ${w(removed)}`);
  return L("Mudou de plataforma", "Changed platform");
}
const customStatusCache = new Map();
const rawActivities = new Map();
const presenceHeard = new Map();
const HEARD_TTL = 15 * 60000;
const presenceTrusted = (id) => !!isFriendOf(id) || Date.now() - (presenceHeard.get(id) || 0) < HEARD_TTL;
function csFrom(acts) {
  const cs = (acts || []).find((a) => a && (a.type === 4 || a.id === "custom"));
  if (!cs) return null;
  const text = cs.state || null;
  const emoji = cs.emoji && cs.emoji.name ? cs.emoji.name : null;
  return text || emoji ? { text, emoji, emojiId: cs.emoji?.id || null, animated: !!cs.emoji?.animated } : null;
}
function customStatusOf(userId) {
  try {
    const raw = rawActivities.get(userId);
    if (raw) return csFrom(raw.activities);
    return csFrom(PresenceStore?.getActivities?.(userId));
  } catch { return null; }
}
function onPresenceUpdates(a) {
  try {
    const list = Array.isArray(a?.updates) ? a.updates : a?.user ? [a] : [];
    for (const u of list) {
      const id = u?.user?.id || u?.userId;
      if (!id || !isVip(id)) continue;
      presenceHeard.set(id, Date.now());
      if (!Array.isArray(u.activities)) continue;
      rawActivities.set(id, { at: Date.now(), activities: u.activities });
      safe(() => observeActivities(id, u.activities));
      if (!diag.csRaw) { diag.csRaw = { at: new Date().toISOString(), types: u.activities.map((x) => x?.type), hasCs: !!csFrom(u.activities) }; saveDiag(); }
    }
  } catch {}
}
const statusKey = (cs) => (cs ? `${cs.emojiId || cs.emoji || ""}\u0001${cs.text || ""}` : "");
const getCsSnap = () => Data.load(k("vipCustomStatus")) || {};
const CS_CONFIRM = 10 * 60000;
const csSteady = (st) => st === "online" || st === "dnd";
const csPending = new Map();
function csObserve(id, cur, away) {
  const known = customStatusCache.has(id);
  const prev = known ? customStatusCache.get(id) : undefined;
  const pend = csPending.get(id);
  if (!cur) {
    if (pend) {
      if (!pend.onlineSince) { pend.onlineSince = Date.now(); later(() => csConfirm(id), CS_CONFIRM + 1000); }
      return null;
    }
    if (!known) { customStatusCache.set(id, null); return { save: true }; }
    if (!prev) return null;
    csPending.set(id, { prev, since: Date.now(), onlineSince: Date.now(), away: !!away });
    later(() => csConfirm(id), CS_CONFIRM + 1000);
    return null;
  }
  const base = pend ? pend.prev : prev;
  csPending.delete(id);
  customStatusCache.set(id, cur);
  if (!known && !pend) return { save: true };
  if (statusKey(base) === statusKey(cur)) return null;
  return { save: true, ev: csEvent(id, base, cur, away || !!pend?.away) };
}
function csConfirm(id) {
  const pend = csPending.get(id);
  if (!pend?.onlineSince || Date.now() - pend.onlineSince < CS_CONFIRM) return;
  if (!csSteady(rawPresence(id)?.status) || customStatusOf(id)) return;
  csPending.delete(id);
  customStatusCache.set(id, null);
  const snap = getCsSnap(); snap[id] = null; Data.save(k("vipCustomStatus"), snap);
  addProfileEvents([{ ...csEvent(id, pend.prev, null, pend.away), at: pend.since }]);
}
function cleanStatusFlicker() {
  if (Data.load(k("csFlickerClean2"))) return;
  const log = getProfileLog();
  const drop = new Set();
  const byUser = new Map();
  log.forEach((e, i) => { if (e.field === "status") (byUser.get(e.userId) || byUser.set(e.userId, []).get(e.userId)).push(i); });
  for (const idx of byUser.values()) {
    const sorted = idx.slice().sort((a, b) => log[a].at - log[b].at);
    for (let j = 0; j + 1 < sorted.length; j++) {
      const a = log[sorted[j]], b = log[sorted[j + 1]];
      if (drop.has(sorted[j])) continue;
      const removed = (a.from || a.fromEmoji) && !a.to && !a.toEmoji;
      const back = !b.from && !b.fromEmoji && (b.to || "") === (a.from || "") && (b.toEmoji || "") === (a.fromEmoji || "");
      if (removed && back && b.at - a.at <= 12 * 3600000) { drop.add(sorted[j]); drop.add(sorted[j + 1]); j++; }
    }
  }
  if (drop.size) { Data.save(k("vipProfileLog"), log.filter((_, i) => !drop.has(i))); profileBus.emit(); }
  Data.save(k("csFlickerClean2"), Date.now());
}
const csEvent = (id, prev, cur, away) => ({ userId: id, at: Date.now(), field: "status", from: prev?.text || null, fromEmoji: prev?.emoji || null, fromEmojiId: prev?.emojiId || null, fromAnimated: !!prev?.animated, to: cur?.text || null, toEmoji: cur?.emoji || null, toEmojiId: cur?.emojiId || null, toAnimated: !!cur?.animated, away: !!away });
const isOnlineStatus = (st) => !!st && st !== "offline";
let seenCache = null;
const getSeen = () => (seenCache ??= Data.load(k("vipSeen")) || {});
function saveSeen() { Data.save(k("vipSeen"), seenCache || {}); }
function markSeen2(id, online) {
  if (online) clearInvisible(id);
  const all = getSeen();
  const cur = all[id] || {};
  all[id] = online ? { ...cur, state: "online", onlineAt: Date.now(), approx: false } : { ...cur, state: "offline", offlineAt: Date.now(), approx: false };
  saveSeen();
}
function initSeen() {
  seenCache = null;
  invisCache = null;
  reactCache = null;
  const all = getSeen();
  const events = loadVip().events;
  const aliveAt = Number(Data.load(k("aliveAt"))) || null;
  const guess = (id, e) => aliveAt || Math.max(e?.onlineAt || 0, e?.offlineAt || 0, events.find((x) => x.userId === id && x.type === "presence")?.at || 0) || null;
  for (const id of Object.keys(getVipList())) {
    const st = rawPresence(id)?.status;
    if (!st) continue;
    const online = isOnlineStatus(st);
    if (online) clearInvisible(id);
    let e = all[id];
    if (!e) {
      const pres = events.filter((x) => x.userId === id && x.type === "presence");
      const lastOff = pres.find((x) => x.to === "offline");
      const lastOn = pres.find((x) => x.from === "offline" && isOnlineStatus(x.to));
      const latest = pres[0];
      e = latest ? { state: isOnlineStatus(latest.to) ? "online" : "offline", offlineAt: lastOff?.at || null, onlineAt: lastOn?.at || null } : { state: null };
    }
    if (e.state !== (online ? "online" : "offline")) e = online ? { ...e, state: "online", onlineAt: guess(id, e), approx: true } : { ...e, state: "offline", offlineAt: guess(id, e), approx: true };
    else if (!online && !e.offlineAt) e = { ...e, offlineAt: guess(id, e), approx: true };
    else if (online && !e.onlineAt) e = { ...e, onlineAt: guess(id, e), approx: true };
    all[id] = e;
  }
  saveSeen();
}
function lastSeenInfo(id) {
  const st = rawPresence(id)?.status;
  if (!st) return null;
  const inv = invisibleAt(id);
  if (inv) return { kind: "invisible", at: inv };
  const e = getSeen()[id];
  if (!e) return null;
  if (!isOnlineStatus(st)) return e.state === "offline" && e.offlineAt ? { kind: "offline", at: e.offlineAt, approx: !!e.approx } : null;
  if (getSettings().vipLastSeenMode !== "both") return null;
  return e.state === "online" && e.onlineAt ? { kind: "online", at: e.onlineAt, approx: !!e.approx } : null;
}
function fmtSeen({ kind, at }) {
  const diff = Date.now() - at;
  if (kind === "invisible") {
    if (diff < 60000) return L("visto invisível agora", "seen invisible now");
    if (diff < 3600000) return L(`visto invisível há ${Math.floor(diff / 60000)} min`, `seen invisible ${Math.floor(diff / 60000)}m ago`);
    if (diff < DAY) return L(`visto invisível há ${Math.floor(diff / 3600000)} h`, `seen invisible ${Math.floor(diff / 3600000)}h ago`);
    if (at >= startOfDay(Date.now()) - DAY) return L(`visto invisível ontem às ${fmtHM(at)}`, `seen invisible yesterday ${fmtHM(at)}`);
    const dd = new Date(at);
    return L(`visto invisível em ${pad(dd.getDate())}/${pad(dd.getMonth() + 1)}`, `seen invisible on ${pad(dd.getMonth() + 1)}/${pad(dd.getDate())}`);
  }
  if (diff < 60000) return L(`${kind} agora`, `${kind} now`);
  if (diff < 3600000) { const m = Math.floor(diff / 60000); return L(`${kind} há ${m} min`, `${kind} for ${m}m`); }
  if (diff < DAY) { const hh = Math.floor(diff / 3600000); return L(`${kind} há ${hh} h`, `${kind} for ${hh}h`); }
  if (at >= startOfDay(Date.now()) - DAY) return L(`${kind} desde ontem às ${fmtHM(at)}`, `${kind} since yesterday ${fmtHM(at)}`);
  const d = new Date(at);
  return L(`${kind} desde ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`, `${kind} since ${pad(d.getMonth() + 1)}/${pad(d.getDate())}`);
}
const fmtSeenTitle = ({ kind, at, approx }) => approx && kind === "offline" ? L(`Ficou offline enquanto o Lurk estava fechado, depois de ${fmtDM(at)}`, `Went offline while Lurk was closed, after ${fmtDM(at)}`) : approx && kind === "online" ? L(`Ficou online enquanto o Lurk estava fechado, depois de ${fmtDM(at)}`, `Came online while Lurk was closed, after ${fmtDM(at)}`) : kind === "invisible" ? L(`Aparece offline, mas teve atividade ${fmtDM(at)}`, `Shows offline, but was active ${fmtDM(at)}`) : `${kind === "offline" ? L("Offline desde", "Offline since") : L("Online desde", "Online since")} ${new Date(at).toLocaleString(dateLocale(), { weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}`;
let presenceStartedAt = Date.now();
function reconcilePresenceGaps() {
  const statuses = safe(() => PresenceStore?.getState?.()?.statuses) || {};
  if (!Object.keys(statuses).length) return false;
  const evs = loadVip().events;
  for (const id of Object.keys(getVipList())) {
    const p = rawPresence(id);
    if (!p?.status) continue;
    const last = evs.find((e) => e.userId === id && e.type === "presence");
    const nowOn = isOnlineStatus(p.status);
    const lastOn = last ? isOnlineStatus(last.to) : false;
    if (lastOn === nowOn || (!last && !nowOn)) continue;
    addVipEvent({ type: "presence", userId: id, at: Date.now(), from: last?.to || "offline", to: p.status, devices: p.devices, approx: true });
  }
  return true;
}
function initPresenceCache() {
  presenceStartedAt = Date.now();
  later(() => { if (!safe(() => reconcilePresenceGaps())) later(() => reconcilePresenceGaps(), 30000); }, 20000);
  presenceCache.clear();
  customStatusCache.clear();
  csPending.clear();
  safe(() => cleanStatusFlicker());
  const snap = getCsSnap();
  const evs = [];
  let changed = false;
  const sample = [];
  for (const id of Object.keys(getVipList())) {
    const p = rawPresence(id);
    presenceCache.set(id, p);
    if (id in snap) customStatusCache.set(id, snap[id]);
    const cur0 = isOnlineStatus(p?.status) ? customStatusOf(id) : null;
    if (cur0 || csSteady(p?.status)) {
      const r = csObserve(id, cur0, true);
      if (r?.ev) evs.push(r.ev);
      if (r?.save) { snap[id] = customStatusCache.get(id); changed = true; }
    }
    safe(() => sample.push({ id: id.slice(-4), st: p?.status || null, types: (PresenceStore?.getActivities?.(id) || []).map((a) => a?.type), hasCs: !!customStatusOf(id) }));
  }
  if (changed) Data.save(k("vipCustomStatus"), snap);
  if (evs.length) safe(() => addProfileEvents(evs));
  diag.cs = { at: new Date().toISOString(), getActivities: typeof PresenceStore?.getActivities, vips: sample };
  diag.profileModal = { found: !!UserProfileModal, via: UserProfileModal?.via || (UserProfileModal ? "module" : null) };
  saveDiag();
  safe(() => initSeen());
}
let presenceHold = 0;
function settlePresence() {
  presenceHold = 0;
  for (const id of Object.keys(getVipList())) { const p = rawPresence(id); if (p) presenceCache.set(id, p); }
  reconcilePresenceGaps();
  safe(() => initSeen());
  safe(() => placeLastSeen());
}
function onPresenceChange() {
  if (!sameAccount() || Date.now() < presenceHold) return;
  healthMark("presence");
  let seenChanged = false;
  const statusEvs = [];
  const csChanged = new Map();
  try {
    const list = getVipList();
    const s = getSettings();
    for (const id of Object.keys(list)) {
      const p = rawPresence(id);
      if (!p) continue;
      const curCs = isOnlineStatus(p.status) ? customStatusOf(id) : null;
      if (curCs || csSteady(p.status)) {
        const r = csObserve(id, curCs, false);
        if (r?.ev) statusEvs.push(r.ev);
        if (r?.save) csChanged.set(id, customStatusCache.get(id));
      } else { const pd = csPending.get(id); if (pd) pd.onlineSince = null; }
      const prev = presenceCache.get(id);
      presenceCache.set(id, p);
      if (!prev || prev.status === p.status) { devObserve(id, p); continue; }
      devLogged.set(id, (p.devices || []).slice());
      safe(() => devDiag(id, p));
      { const t = devPending.get(id); if (t) { clearTimeout(t.timer); devPending.delete(id); } }
      if (isOnlineStatus(prev.status) !== isOnlineStatus(p.status)) { markSeen2(id, isOnlineStatus(p.status)); seenChanged = true; }
      const early = Date.now() - presenceStartedAt < 45000 && prev.status === "offline";
      addVipEvent({ type: "presence", userId: id, at: Date.now(), from: prev.status, to: p.status, devices: p.devices, ...(early ? { approx: true } : {}) });
      const lastOff = prev.status === "offline" ? loadVip().events.find((e) => e.userId === id && e.type === "presence" && e.to === "offline") : null;
      const blip = !!lastOff && !lastOff.approx && Date.now() - lastOff.at <= RECONNECT_GAP;
      if (prev.status === "offline" && !blip) safe(() => checkOddHour(id));
      if (prev.status === "offline" && !blip && vipFlag(id, "notifyOnline")) {
        notify({
          title: L("Lista VIP", "VIP list"), text: L(`${nameOf(id, list[id])} ficou ${STATUS_PT[p.status] || p.status}`, `${nameOf(id, list[id])} is now ${STATUS_PT[p.status] || p.status}`) + (p.devices?.length ? ` (${fmtDevices(p.devices)})` : ""),
          icon: avatarOf(UserStore?.getUser?.(id), id), onClick: () => openVip(id),
          toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound,
        });
      }
    }
  } catch (e) { Logger.error("presence", e); }
  if (csChanged.size) safe(() => { const snap = getCsSnap(); for (const [id, cs] of csChanged) snap[id] = cs; Data.save(k("vipCustomStatus"), snap); });
  if (statusEvs.length) safe(() => addProfileEvents(statusEvs));
  if (seenChanged) safe(() => placeLastSeen());
}

const REL_PENDING_INCOMING = 3;
const REL_PENDING_OUTGOING = 4;
const REL_FRIEND = 1;
const declinedByMe = new Map();

function relEntries() {
  const raw = safe(() => RelationshipStore?.getMutableRelationships?.()) || safe(() => RelationshipStore?.getRelationships?.()) || {};
  const entries = raw instanceof Map ? [...raw.entries()] : Object.entries(raw);
  return entries.map(([id, v]) => [id, typeof v === "number" ? v : v?.type]);
}
function snapshotUser(id, user) {
  const u = UserStore?.getUser?.(id) || user;
  return {
    userId: id,
    username: u?.username ?? null,
    globalName: u?.globalName ?? u?.global_name ?? null,
    avatarURL: u?.getAvatarURL ? avatarOf(u, id) : u?.avatar ? `https://cdn.discordapp.com/avatars/${id}/${u.avatar}.webp?size=128` : defaultAvatar(u, id),
  };
}
function initPendingReqs() {
  if (!getSettings().friendReqTrack) return;
  const rels = relEntries();
  if (!rels.length) return;
  const typeOf = new Map(rels);
  const pending = getPendingReqs();
  const current = new Set();
  for (const [id, type] of rels) {
    if (type !== REL_PENDING_INCOMING) continue;
    current.add(id);
    if (!pending[id]) {
      const since = Date.parse(safe(() => RelationshipStore?.getSince?.(id)) || "") || Date.now();
      pending[id] = { ...snapshotUser(id), at: since };
    }
  }

  const canceled = getCanceledReqs();
  let changed = false;
  for (const id of Object.keys(pending)) {
    if (current.has(id)) continue;
    if (typeOf.get(id) !== REL_FRIEND && pending[id]?.userId && pending[id]?.at) {
      canceled.unshift({ ...pending[id], canceledAt: null, offline: true });
      changed = true;
    }
    delete pending[id];
  }
  savePendingReqs(pending);
  if (changed) saveCanceledReqs(canceled);
}
const sentTracking = () => getSettings().friendsEnabled && getSettings().sentReqTrack;
function initOutgoingReqs() {
  if (!sentTracking()) return;
  const rels = relEntries();
  if (!rels.length) return;
  const typeOf = new Map(rels);
  const out = getOutgoingReqs();
  const current = new Set();
  for (const [id, type] of rels) {
    if (type !== REL_PENDING_OUTGOING) continue;
    current.add(id);
    if (!out[id]) out[id] = { ...snapshotUser(id), at: Date.parse(safe(() => RelationshipStore?.getSince?.(id)) || "") || Date.now() };
  }
  const declined = getDeclinedSent();
  let changed = false;
  for (const id of Object.keys(out)) {
    if (current.has(id)) continue;
    if (typeOf.get(id) !== REL_FRIEND && out[id]?.userId && out[id]?.at) { declined.unshift({ ...out[id], declinedAt: null, offline: true, noticedAt: Date.now() }); changed = true; }
    delete out[id];
  }
  saveOutgoingReqs(out);
  if (changed) saveDeclinedSent(declined);
}
function onOutgoingAdd(rel) {
  if (!sentTracking() || !rel?.id) return;
  const out = getOutgoingReqs();
  if (rel.type === REL_PENDING_OUTGOING) { out[rel.id] = { ...snapshotUser(rel.id, rel.user), at: Date.parse(rel.since || "") || Date.now() }; saveOutgoingReqs(out); }
  else if (out[rel.id]) { delete out[rel.id]; saveOutgoingReqs(out); }
}
function onOutgoingRemove(id) {
  if (!sentTracking() || !id) return;
  const out = getOutgoingReqs();
  const req = out[id];
  if (!req) return;
  delete out[id];
  saveOutgoingReqs(out);
  const mine = declinedByMe.get(id);
  if (mine && Date.now() - mine < 30000) return;
  const entry = { ...req, ...snapshotUser(id), at: req.at, declinedAt: Date.now() };
  saveDeclinedSent([entry, ...getDeclinedSent()]);
  const s = getSettings();
  notify({
    title: L("Pedido de amizade recusado", "Friend request declined"),
    text: L(`${nameOf(id, req)} recusou seu pedido de amizade${req.at ? ` depois de ${fmtDur(Date.now() - req.at)}` : ""}`, `${nameOf(id, req)} declined your friend request${req.at ? ` after ${fmtDur(Date.now() - req.at)}` : ""}`),
    icon: entry.avatarURL, toast: s.friendReqToast, desktop: s.friendReqDesktop, sound: s.friendReqSound,
  });
}
function onRelationshipAdd(action) {
  try {
    safe(() => onOutgoingAdd(action?.relationship));
    if (!getSettings().friendReqTrack || !getSettings().friendsEnabled) return;
    const rel = action?.relationship;
    if (!rel?.id) return;
    const pending = getPendingReqs();
    if (rel.type === REL_PENDING_INCOMING) {
      pending[rel.id] = { ...snapshotUser(rel.id, rel.user), at: Date.parse(rel.since || "") || Date.now() };
      savePendingReqs(pending);
    } else if (pending[rel.id]) {
      delete pending[rel.id];
      savePendingReqs(pending);
    }
  } catch (e) { Logger.error("RELATIONSHIP_ADD", e); }
}
function onRelationshipRemove(action) {
  try {
    safe(() => onOutgoingRemove(action?.relationship?.id));
    if (!getSettings().friendReqTrack || !getSettings().friendsEnabled) return;
    const id = action?.relationship?.id;
    if (!id) return;
    const pending = getPendingReqs();
    const req = pending[id];
    if (!req) return;
    delete pending[id];
    savePendingReqs(pending);
    const mine = declinedByMe.get(id);
    if (mine && Date.now() - mine < 30000) return;
    const entry = { ...req, ...snapshotUser(id), at: req.at, canceledAt: Date.now() };
    saveCanceledReqs([entry, ...getCanceledReqs()]);
    const s = getSettings();
    notify({
      title: L("Pedido de amizade cancelado", "Friend request canceled"),
      text: L(`${nameOf(id, req)} te mandou pedido de amizade e cancelou${req.at ? ` depois de ${fmtDur(Date.now() - req.at)}` : ""}`, `${nameOf(id, req)} sent you a friend request and canceled it${req.at ? ` after ${fmtDur(Date.now() - req.at)}` : ""}`),
      icon: entry.avatarURL, toast: s.friendReqToast, desktop: s.friendReqDesktop, sound: s.friendReqSound,
    });
  } catch (e) { Logger.error("RELATIONSHIP_REMOVE", e); }
}
function patchRelationshipActions() {
  if (!RelationshipActions) return;
  for (const key of Object.keys(RelationshipActions)) {
    if (typeof RelationshipActions[key] !== "function" || !/remove|cancel|ignore|decline|block/i.test(key)) continue;
    Patcher.before(RelationshipActions, key, (_, args) => {
      const a = args?.[0];
      const id = typeof a === "string" ? a : a?.userId || a?.id;
      if (id) declinedByMe.set(String(id), Date.now());
    });
  }
}

let reqMemo = null;
const friendsBus = createBus(() => { reqMemo = null; });
const DISCORD_EPOCH = 1420070400000;
const accountCreatedAt = (id) => { try { return Number(BigInt(id) >> 22n) + DISCORD_EPOCH; } catch { return null; } };
const getReqSeen = () => Data.load(k("friendReqSeen")) || 0;
const getRemovedSeen = () => Data.load(k("removedSeen")) || 0;
const markReqSeen = () => { Data.save(k("friendReqSeen"), Date.now()); updateFriendsBadge(); };
const markRemovedSeen = () => { Data.save(k("removedSeen"), Date.now()); updateFriendsBadge(); };
const getRemovedFriends = () => Data.load(k("removedFriends")) || [];
function saveRemovedFriends(list) { Data.save(k("removedFriends"), list.slice(0, 1000)); friendsBus.emit(); updateFriendsBadge(); }
const getSpamGuilds = () => Data.load(k("spamGuilds")) || [];
function saveSpamGuilds(list) { Data.save(k("spamGuilds"), list); safe(() => pruneSpamSticky(pendingRequestIds())); friendsBus.emit(); updateFriendsBadge(); }
const getFriendSnapshot = () => Data.load(k("friendSnapshot")) || null;
const saveFriendSnapshot = (o) => Data.save(k("friendSnapshot"), o);
const reqFirstSeen = new Map();
function pendingRequestIds() {
  return relEntries().filter(([, t]) => t === REL_PENDING_INCOMING).map(([id]) => id);
}
function requestSentAt(id) {
  const since = Date.parse(safe(() => RelationshipStore?.getSince?.(id)) || "");
  if (since) return since;
  const p = getPendingReqs()[id] || getOutgoingReqs()[id];
  if (p?.at) return p.at;
  if (!reqFirstSeen.has(id)) reqFirstSeen.set(id, Date.now());
  return reqFirstSeen.get(id);
}
const PROFILE_TTL = 7 * DAY;
let profileCache = null;
const getProfileCache = () => (profileCache ??= Data.load(k("reqProfiles")) || {});
function saveProfileCacheSoon() { Data.save(k("reqProfiles"), getProfileCache()); }
const profileQueue = [];
let lurkAlive = false;
const profileFails = new Map();
let profileBusy = false;
let profilePauseUntil = 0;
function queueProfile(id) {
  const cur = getProfileCache()[id];
  if (cur && Date.now() - cur.at < PROFILE_TTL) return;
  if ((profileFails.get(id) || 0) >= 3 || profileQueue.includes(id)) return;
  profileQueue.push(id);
  runProfileQueue();
}
async function runProfileQueue() {
  if (profileBusy) return;
  if (!RestAPI && !ProfileActions) { diag.profileQueue = "no profile module"; saveDiag(); return; }
  profileBusy = true;
  while (profileQueue.length && lurkAlive) {
    const wait = profilePauseUntil - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    const id = profileQueue.shift();
    try {
      getProfileCache()[id] = await loadProfile(id);
      saveProfileCacheSoon();
      friendsBus.emit();
      updateFriendsBadge();
    } catch (e) {
      const status = e?.status || e?.statusCode;
      if (status === 429) {
        const retry = Number(e?.body?.retry_after || e?.retry_after) || 30;
        profilePauseUntil = Date.now() + retry * 1000 + 1000;
        profileQueue.unshift(id);
      } else {
        profileFails.set(id, (profileFails.get(id) || 0) + 1);
        if ((profileFails.get(id) || 0) >= 3) { getProfileCache()[id] = { ...readProfile(id), failed: true }; friendsBus.emit(); }
        else profileQueue.push(id);
      }
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
  if (!lurkAlive) profileQueue.length = 0;
  profileBusy = false;
}
function pruneProfileCache(ids) {
  const keep = new Set(ids);
  const c = getProfileCache();
  let changed = false;
  for (const id of Object.keys(c)) if (!keep.has(id)) { delete c[id]; changed = true; }
  if (changed) saveProfileCacheSoon();
}
const profileDiag = { method: null, ok: 0, fail: 0, lastError: null, lastKeys: null };
async function loadProfile(id) {
  if (RestAPI) {
    try {
      const res = await bgGet({ url: `/users/${id}/profile`, query: { with_mutual_guilds: true, with_mutual_friends: true, with_mutual_friends_count: false }, oldFormErrors: true });
      const body = res?.body || res;
      if (body && typeof body === "object" && (body.user || body.mutual_guilds || body.connected_accounts)) {
        profileDiag.method = "rest"; profileDiag.ok++; profileDiag.lastKeys = Object.keys(body).slice(0, 20);
        diag.profile = { ...profileDiag }; saveDiag();
        return profileFromBody(body);
      }
    } catch (e) {
      const status = e?.status || e?.statusCode;
      profileDiag.fail++; profileDiag.lastError = `${status || ""} ${e?.body?.message || e?.message || e}`.trim().slice(0, 200);
      diag.profile = { ...profileDiag }; saveDiag();
      if (status === 429 || !ProfileActions) throw e;
    }
  }
  await ProfileActions.fetchProfile(id, { withMutualGuilds: true, withMutualFriends: true });
  profileDiag.method = "store"; profileDiag.ok++;
  diag.profile = { ...profileDiag }; saveDiag();
  return readProfile(id);
}
function profileFromBody(b) {
  const friends = Array.isArray(b.mutual_friends) ? b.mutual_friends : null;
  const badges = b.badges || [];
  const nitroBadge = badges.find((x) => /premium|nitro/i.test(`${x.id || ""} ${x.description || ""}`)) || null;
  const up = b.user_profile || {};
  return {
    at: Date.now(), loaded: true,
    mutualFriends: friends ? friends.length : Number.isFinite(b.mutual_friends_count) ? b.mutual_friends_count : null,
    friendNames: friends ? friends.map((f) => f.global_name || f.globalName || f.username).filter(Boolean).slice(0, 30) : [],
    mutualGuilds: (b.mutual_guilds || []).map((g) => g.id).filter(Boolean),
    nitro: !!(b.premium_type || b.premium_since || b.premium_guild_since || nitroBadge),
    nitroIcon: nitroBadge?.icon ? `https://cdn.discordapp.com/badge-icons/${nitroBadge.icon}.png` : null, nitroTitle: nitroBadge?.description || "Nitro",
    connections: (b.connected_accounts || []).length,
    connected: Array.isArray(b.connected_accounts) ? b.connected_accounts.map((c) => ({ type: c.type, name: c.name, id: c.id, verified: !!c.verified })) : undefined,
    bio: up.bio !== undefined ? up.bio : b.user?.bio,
    pronouns: up.pronouns !== undefined ? up.pronouns : b.user?.pronouns,
    banner: b.user && "banner" in b.user ? b.user.banner : up.banner,
  };
}
const userLabel = (x) => { const u = x?.user || x; return u?.globalName || u?.global_name || u?.username || null; };
function readProfile(id) {
  const prof = safe(() => UserProfileStore?.getUserProfile?.(id)) || {};
  const friends = safe(() => UserProfileStore?.getMutualFriends?.(id));
  const friendsCount = Array.isArray(friends) ? friends.length : safe(() => UserProfileStore?.getMutualFriendsCount?.(id));
  const guilds = mutualGuildIds(id);
  const badges = prof.badges || [];
  const nitroBadge = badges.find((b) => /premium|nitro/i.test(`${b.id || ""} ${b.description || ""}`)) || null;
  const nitro = !!(prof.premiumType || prof.premiumSince || prof.premium_type || nitroBadge);
  const connections = (prof.connectedAccounts || prof.connected_accounts || []).length;
  return {
    at: Date.now(), loaded: true,
    mutualFriends: Number.isFinite(friendsCount) ? friendsCount : null,
    friendNames: Array.isArray(friends) ? friends.map(userLabel).filter(Boolean).slice(0, 30) : [],
    mutualGuilds: guilds, nitro, connections,
    nitroIcon: nitroBadge?.icon ? `https://cdn.discordapp.com/badge-icons/${nitroBadge.icon}.png` : null, nitroTitle: nitroBadge?.description || "Nitro",
  };
}
const getSpamSticky = () => Data.load(k("spamSticky")) || {};
function stickSpam(id, guildId) {
  const st = getSpamSticky();
  if (st[id] === guildId) return;
  st[id] = guildId;
  Data.save(k("spamSticky"), st);
}
function pruneSpamSticky(pendingIds) {
  const st = getSpamSticky();
  const keep = new Set(pendingIds);
  const ignored = getSpamGuilds();
  let changed = false;
  for (const id of Object.keys(st)) if (!keep.has(id) || !ignored.includes(st[id])) { delete st[id]; changed = true; }
  if (changed) Data.save(k("spamSticky"), st);
}
function requestInfo(id) {
  const u = UserStore?.getUser?.(id);
  const pend = getPendingReqs()[id] || getOutgoingReqs()[id] || {};
  const cached = getProfileCache()[id];
  const liveGuilds = mutualGuildIds(id);
  const prof = cached ? { ...cached, mutualGuilds: [...new Set([...(cached.mutualGuilds || []), ...liveGuilds])] } : { mutualGuilds: liveGuilds, mutualFriends: null, friendNames: [], nitro: false, connections: 0, loaded: false };
  const created = accountCreatedAt(id);
  const ageDays = created ? (Date.now() - created) / DAY : null;
  const s = getSettings();
  const normalSignal = (prof.mutualFriends || 0) > 0 || prof.connections > 0 || prof.nitro;
  const bot = prof.loaded && ageDays != null && ageDays <= Number(s.friendsBotDays) && !normalSignal;
  const fresh = ageDays != null && ageDays <= Number(s.friendsNewDays);
  const ignored = getSpamGuilds();
  let spamGuild = liveGuilds.find((g) => ignored.includes(g)) || prof.mutualGuilds.find((g) => ignored.includes(g)) || null;
  let left = false;
  if (spamGuild) stickSpam(id, spamGuild);
  else { const st = getSpamSticky()[id]; if (st && ignored.includes(st)) { spamGuild = st; left = true; } }
  const declined = getDeclined()[id] || null;
  const spam = spamGuild ? { why: "guild", guildId: spamGuild, left } : declined && s.spamDeclined ? { why: "declined" } : bot && s.spamHideBots ? { why: "bot" } : null;
  return {
    id, sentAt: requestSentAt(id), created, ageDays, bot, fresh, spam, prof, declined,
    name: u?.globalName || u?.global_name || pend.globalName || u?.username || pend.username || id,
    username: u?.username || pend.username || null,
    avatarURL: u ? avatarOf(u, id) : pend.avatarURL || null,
    hasAvatar: !!(u?.avatar ?? pend.avatarURL?.includes("/avatars/")),
  };
}
function outgoingRequestIds() {
  return relEntries().filter(([, t]) => t === REL_PENDING_OUTGOING).map(([id]) => id);
}
function sentRequests() {
  const ids = new Set([...outgoingRequestIds()]);
  return [...ids].map(requestInfo).sort((a, b) => b.sentAt - a.sentAt);
}
function friendRequests() {
  if (!reqMemo || Date.now() - reqMemo.at > 3000) reqMemo = { at: Date.now(), list: pendingRequestIds().map(requestInfo).sort((a, b) => b.sentAt - a.sentAt) };
  return reqMemo.list;
}
function newFriendsCount() {
  if (!getSettings().friendsEnabled) return 0;
  const rs = getReqSeen(), ms = getRemovedSeen();
  return friendRequests().filter((r) => !r.spam && r.sentAt > rs).length + getRemovedFriends().filter((r) => r.at > ms).length
    + (safe(() => unseenGaveUp(seenOf)) || 0);
}
function currentFriendIds() {
  return relEntries().filter(([, t]) => t === REL_FRIEND).map(([id]) => id);
}
function snapshotFriends() {
  const ids = currentFriendIds();
  if (!ids.length) return;
  const old = getFriendSnapshot() || {};
  const next = {};
  for (const id of ids) next[id] = old[id] && !UserStore?.getUser?.(id) ? old[id] : snapshotUser(id);
  saveFriendSnapshot(next);
}
function checkRemovedWhileAway() {
  if (!getSettings().friendsEnabled) return;
  const ids = currentFriendIds();
  const snap = getFriendSnapshot();
  if (!ids.length) return;
  if (!snap) { snapshotFriends(); return; }
  const now = new Set(ids);
  const types = new Map(relEntries());
  const gone = Object.keys(snap).filter((id) => !now.has(id) && types.get(id) !== 2);
  if (gone.length && gone.length <= Math.max(5, Object.keys(snap).length * 0.3)) {
    const at = Date.now();
    saveRemovedFriends([...gone.map((id) => ({ ...snap[id], userId: id, at, away: true })), ...getRemovedFriends()]);
  }
  snapshotFriends();
}
const getDeclined = () => Data.load(k("declinedReqs")) || {};
function recordDeclined(id, user) {
  const all = getDeclined();
  const cur = all[id] || { count: 0, firstAt: Date.now() };
  const snap = snapshotUser(id, user);
  all[id] = { ...cur, count: (cur.count || 0) + 1, lastAt: Date.now(), username: snap.username || cur.username || null, globalName: snap.globalName || cur.globalName || null };
  Data.save(k("declinedReqs"), all);
  friendsBus.emit();
}
function onFriendRemoved(action) {
  try {
    const rel = action?.relationship;
    if (rel?.id && (rel.type === REL_PENDING_INCOMING || getPendingReqs()[rel.id] || reqFirstSeen.has(rel.id) || getProfileCache()[rel.id])) {
      const mineAt = declinedByMe.get(rel.id);
      if (mineAt && Date.now() - mineAt < 30000) recordDeclined(rel.id, rel.user);
    }
    if (!getSettings().friendsEnabled) return;
    const id = action?.relationship?.id;
    if (!id) return;
    const snap = getFriendSnapshot() || {};
    const wasFriend = action?.relationship?.type === REL_FRIEND || !!snap[id];
    const mine = declinedByMe.get(id);
    if (wasFriend && !(mine && Date.now() - mine < 30000)) {
      saveRemovedFriends([{ ...(snap[id] || {}), ...snapshotUser(id), userId: id, at: Date.now() }, ...getRemovedFriends()]);
    }
    later(() => snapshotFriends(), 500);
    friendsBus.emit();
    updateFriendsBadge();
  } catch (e) { Logger.error("friend removed", e); }
}
function onFriendAdded(action) {
  try {
    if (!getSettings().friendsEnabled) return;
    const rel = action?.relationship;
    if (rel?.type === REL_FRIEND) later(() => snapshotFriends(), 500);
    if (rel?.type === REL_PENDING_INCOMING && rel.id) { reqFirstSeen.set(rel.id, Date.parse(rel.since || "") || Date.now()); queueProfile(rel.id); }
    friendsBus.emit();
    updateFriendsBadge();
  } catch (e) { Logger.error("friend added", e); }
}
const errInfo = (e) => ({ status: e?.status || e?.statusCode || null, code: e?.body?.code ?? e?.code ?? null, message: String(e?.body?.message || e?.message || e).slice(0, 160), captcha: !!(e?.body?.captcha_key || e?.body?.captcha_sitekey) });
async function respondRequest(id, accept, confirmStranger) {
  const A = RelationshipActions || {};
  const ctx = { location: "Friends" };
  const headers = { "X-Context-Properties": safe(() => btoa(JSON.stringify(ctx))) || "" };
  const tries = accept ? [
    ["rest.put", RestAPI && (() => RestAPI.put({ url: `/users/@me/relationships/${id}`, body: confirmStranger ? { confirm_stranger_request: true } : {}, headers, oldFormErrors: true }))],
    ["acceptFriendRequest", !RestAPI && typeof A.acceptFriendRequest === "function" && (() => A.acceptFriendRequest({ userId: id, context: ctx }))],
  ] : [
    ["cancelFriendRequest", typeof A.cancelFriendRequest === "function" && (() => A.cancelFriendRequest(id, ctx))],
    ["removeRelationship", typeof A.removeRelationship === "function" && (() => A.removeRelationship(id, ctx))],
    ["rest.del", RestAPI && (() => RestAPI.del({ url: `/users/@me/relationships/${id}`, headers, oldFormErrors: true }))],
  ];
  if (!accept) declinedByMe.set(id, Date.now());
  const errors = [];
  for (const [how, fn] of tries) {
    if (!fn) continue;
    try {
      await fn();
      safe(() => Data.save("diagFriendAction", { version: VERSION, at: new Date().toISOString(), accept, ok: how, errors }));
      return how;
    } catch (e) {
      const info = errInfo(e);
      errors.push({ how, ...info });
      if (info.status === 429 || info.captcha || info.code === 80013) break;
    }
  }
  safe(() => Data.save("diagFriendAction", { version: VERSION, at: new Date().toISOString(), accept, ok: null, errors }));
  const last = errors[errors.length - 1] || {};
  const err = new Error(last.message || "no method");
  err.status = last.status; err.captcha = errors.some((x) => x.captcha); err.stranger = errors.some((x) => x.code === 80013);
  throw err;
}
function openProfile(id) {
  try {
    if (UserProfileModal) { const r = UserProfileModal.openUserProfileModal({ userId: id, analyticsLocation: { section: "Lurk" } }); diag.openProfile = { at: new Date().toISOString(), ok: true }; saveDiag(); return r; }
    diag.openProfile = { at: new Date().toISOString(), ok: false, reason: "no module" }; saveDiag();
  } catch (e) { Logger.error("profile", e); diag.openProfile = { at: new Date().toISOString(), ok: false, reason: String(e?.message || e).slice(0, 200) }; saveDiag(); }
  openDM(null, id, false);
}
const bulk = { running: false, kind: null, done: 0, total: 0, failed: 0, cancel: false };
async function bulkDecline(ids, kind) {
  if (bulk.running || !ids.length) return;
  Object.assign(bulk, { running: true, kind, done: 0, total: ids.length, failed: 0, cancel: false });
  friendsBus.emit();
  for (const id of ids) {
    if (bulk.cancel || !lurkAlive) break;
    try { await respondRequest(id, false); }
    catch (e) {
      const status = e?.status || e?.statusCode;
      if (status === 429) { const retry = Number(e?.body?.retry_after) || 10; await new Promise((r) => setTimeout(r, retry * 1000 + 500)); try { await respondRequest(id, false); } catch { bulk.failed++; } }
      else bulk.failed++;
    }
    bulk.done++;
    friendsBus.emit();
    if (bulk.done < bulk.total) await new Promise((r) => setTimeout(r, 2000 + Math.random() * 3000));
  }
  const { done, failed, cancel } = bulk;
  Object.assign(bulk, { running: false, kind: null, cancel: false });
  friendsBus.emit();
  toast(cancel ? L(`Parado: ${done - failed} recusados.`, `Stopped: ${done - failed} declined.`) : failed ? L(`${done - failed} recusados, ${failed} com erro.`, `${done - failed} declined, ${failed} failed.`) : L(`${done} pedidos recusados.`, `${done} requests declined.`), { type: failed ? "warning" : "success" });
}
function BulkProgress() {
  useBus(friendsBus);
  if (!bulk.running) return null;
  const pct = bulk.total ? Math.round((bulk.done / bulk.total) * 100) : 0;
  return h(Group, null, h("div", { className: "dmtt-row dmtt-bulk" },
    h("span", { className: "dmtt-row-main" },
      h("span", { className: "dmtt-row-title" }, L(`Recusando ${bulk.done} de ${bulk.total}…`, `Declining ${bulk.done} of ${bulk.total}…`)),
      h("span", { className: "dmtt-bar" }, h("span", { style: { width: `${Math.max(3, pct)}%` } }))),
    h("button", { className: "dmtt-link", onClick: () => { bulk.cancel = true; } }, L("Parar", "Stop"))));
}
const BULK_MAX = 25;
function confirmBulk(ids, kind, label) {
  const batch = ids.slice(0, BULK_MAX);
  const extra = ids.length > BULK_MAX;
  confirmDanger(label, extra
    ? L(`Recusar os ${BULK_MAX} primeiros de ${ids.length} pedidos? Vai um de cada vez, com 2 a 5 segundos entre eles, e no máximo ${BULK_MAX} por rodada. Você pode parar no meio.`, `Decline the first ${BULK_MAX} of ${ids.length} requests? It goes one at a time, 2 to 5 seconds apart, up to ${BULK_MAX} per round. You can stop midway.`)
    : L(`Recusar ${batch.length} ${plural(batch.length, "pedido", "pedidos")}? Vai um de cada vez, com 2 a 5 segundos entre eles. Você pode parar no meio.`, `Decline ${batch.length} ${plural(batch.length, "request", "requests")}? It goes one at a time, 2 to 5 seconds apart. You can stop midway.`),
    () => bulkDecline(batch, kind), L("Recusar", "Decline"));
}
function initFriends() {
  if (!getSettings().friendsEnabled) return;
  checkRemovedWhileAway();
  const ids = pendingRequestIds();
  if (ids.length) { pruneProfileCache(ids); pruneSpamSticky(ids); }
  updateFriendsBadge();
}

const FREQ_WEEKS = 4;
const freqBus = createBus();
let freqCache = null;
let freqDirty = false;
let freqXCache = null;
const getFreq = () => (freqCache ??= Data.load(k("vipFreq")) || {});
const getFreqX = () => (freqXCache ??= Object.assign({ cov: {}, dev: {} }, Data.load(k("vipFreqX")) || {}));
function weekStartOf(ms) { const d = new Date(ms); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.getTime(); }
const slotOf = (ms) => { const d = new Date(ms); return ((d.getDay() + 6) % 7) * 24 + d.getHours(); };
function addFreqMinutes(id, at, minutes) {
  const all = getFreq();
  const u = all[id] || (all[id] = {});
  const wk = String(weekStartOf(at));
  const arr = u[wk] || (u[wk] = new Array(168).fill(0));
  arr[slotOf(at)] += minutes;
  freqDirty = true;
}
const weekArr = (obj, wk) => obj[wk] || (obj[wk] = new Array(168).fill(0));
function pruneFreq() {
  const all = getFreq();
  const x = getFreqX();
  const keep = weekStartOf(Date.now()) - (FREQ_WEEKS - 1) * 7 * DAY;
  for (const id of Object.keys(all)) {
    if (!isVip(id) && !isRemovedVip(id)) { delete all[id]; freqDirty = true; continue; }
    for (const wk of Object.keys(all[id])) if (Number(wk) < keep) { delete all[id][wk]; freqDirty = true; }
  }
  for (const wk of Object.keys(x.cov)) if (Number(wk) < keep) { delete x.cov[wk]; freqDirty = true; }
  for (const id of Object.keys(x.dev)) {
    if (!isVip(id) && !isRemovedVip(id)) { delete x.dev[id]; freqDirty = true; continue; }
    for (const wk of Object.keys(x.dev[id])) if (Number(wk) < keep) { delete x.dev[id][wk]; freqDirty = true; }
  }
}
function flushFreq() { if (!freqDirty) return; freqDirty = false; Data.save(k("vipFreq"), getFreq()); Data.save(k("vipFreqX"), getFreqX()); freqBus.emit(); }
function sampleFreq() {
  const now = Date.now();
  const wk = String(weekStartOf(now));
  const slot = slotOf(now);
  const x = getFreqX();
  weekArr(x.cov, wk)[slot] += 1;
  freqDirty = true;
  for (const id of Object.keys(getVipList())) {
    const p = rawPresence(id);
    if (!p?.status || p.status === "offline") continue;
    addFreqMinutes(id, now, 1);
    const pc = p.devices.some((d) => d === "desktop" || d === "web");
    const mob = p.devices.includes("mobile");
    if (!pc && !mob) continue;
    const u = x.dev[id] || (x.dev[id] = {});
    const w = u[wk] || (u[wk] = { p: new Array(168).fill(0), m: new Array(168).fill(0) });
    w[pc ? "p" : "m"][slot] += 1;
  }
}
function seedFreq() {
  const all = getFreq();
  const since = weekStartOf(Date.now()) - (FREQ_WEEKS - 1) * 7 * DAY;
  const events = loadVip().events;
  for (const id of Object.keys(getVipList())) {
    if (all[id] && Object.keys(all[id]).length) continue;
    const pres = events.filter((e) => e.userId === id && e.type === "presence").sort((a, b) => a.at - b.at);
    for (let i = 0; i < pres.length; i++) {
      if (pres[i].to === "offline") continue;
      const end = Math.min(pres[i + 1]?.at || Date.now(), Date.now());
      for (let t = Math.max(pres[i].at, since); t < end; t += 60000) addFreqMinutes(id, t, 1);
    }
    if (!all[id]) all[id] = {};
  }
  flushFreq();
}
const freqMatrix = (id) => matrixOf(getFreq()[id] || {});
function matrixOf(u) {
  const weeks = Object.keys(u);
  const sum = new Array(168).fill(0);
  for (const wk of weeks) u[wk].forEach((v, i) => { sum[i] += v; });
  return { sum, weeks: weeks.length, total: sum.reduce((a, b) => a + b, 0) };
}
const hourSums = (arr168) => { const out = new Array(24).fill(0); arr168.forEach((v, i) => { out[i % 24] += v; }); return out; };
function bestWindow(hours, len) {
  let best = -1; let at = 0;
  for (let i = 0; i < 24; i++) { let t = 0; for (let j = 0; j < len; j++) t += hours[(i + j) % 24]; if (t > best) { best = t; at = i; } }
  return { from: at, to: (at + len) % 24, total: best };
}
const median = (arr) => { const a = [...arr].sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; };
function routineOf(id) {
  const since = Date.now() - FREQ_WEEKS * 7 * DAY;
  const x = getFreqX();
  return computeRoutine({
    now: Date.now(),
    weeks: getFreq()[id] || {},
    cov: x.cov,
    dev: x.dev[id] || {},
    talkTimes: [
      ...loadVip().messages.filter((m) => m.userId === id && (m.createdAt || 0) >= since).map((m) => m.createdAt),
      ...getHistory().filter((r) => r.userId === id && (r.startedAt || 0) >= since).map((r) => r.startedAt),
    ],
    presence: presenceEventsFor([id]).filter((e) => e.type === "presence" && e.at >= since),
    daily: getDaily()[id] || {},
  });
}
function computeRoutine({ now, weeks: u, cov, dev, talkTimes, presence, daily }) {
  const x = { cov };
  const { sum, weeks, total } = matrixOf(u);
  const hours = hourSums(sum);
  const daysTot = Array.from({ length: 7 }, (_, d) => sum.slice(d * 24, d * 24 + 24).reduce((a, b) => a + b, 0));
  let coveredDays = 0;
  for (const wk of new Set([...Object.keys(u), ...Object.keys(x.cov)])) {
    for (let d = 0; d < 7; d++) {
      const start = Number(wk) + d * DAY;
      if (start > now) continue;
      const on = (u[wk] || []).slice(d * 24, d * 24 + 24).some((v) => v > 0);
      const cv = (x.cov[wk] || []).slice(d * 24, d * 24 + 24).some((v) => v > 0);
      if (on || cv) coveredDays++;
    }
  }
  const curWk = weekStartOf(now);
  const slotNow = slotOf(now);
  const thisWeek = (u[String(curWk)] || []).reduce((a, b) => a + b, 0);
  const prevArr = u[String(curWk - 7 * DAY)];
  const prevSame = prevArr ? prevArr.slice(0, slotNow + 1).reduce((a, b) => a + b, 0) : null;
  const covSum = new Array(168).fill(0);
  for (const wk of Object.keys(x.cov)) x.cov[wk].forEach((v, i) => { covSum[i] += v; });
  const onWithCov = new Array(168).fill(0);
  for (const wk of Object.keys(x.cov)) (u[wk] || []).forEach((v, i) => { onWithCov[i] += v; });
  const covH = hourSums(covSum); const onH = hourSums(onWithCov);
  const chance = covH.map((c, i) => (c >= 20 ? Math.min(1, onH[i] / c) : null));
  const talk = new Array(24).fill(0);
  for (const t of talkTimes) talk[new Date(t).getHours()]++;
  const devP = new Array(24).fill(0); const devM = new Array(24).fill(0);
  for (const w of Object.values(dev)) { w.p.forEach((v, i) => { devP[i % 24] += v; }); w.m.forEach((v, i) => { devM[i % 24] += v; }); }
  const pres = [...presence].sort((a, b) => a.at - b.at);
  const sessions = [];
  for (const e of pres) {
    const online = e.to && e.to !== "offline";
    const last = sessions[sessions.length - 1];
    if (online) { if (last && last.end != null && e.at - last.end < 30 * 60000) last.end = null; else if (!last || last.end != null) sessions.push({ start: e.at, end: null }); }
    else if (last && last.end == null) last.end = e.at;
  }
  const SHIFT = 5 * 3600000;
  const perDay = new Map();
  for (const ss of sessions) {
    if (ss.end == null) continue;
    const key = startOfDay(ss.start - SHIFT);
    const d = perDay.get(key) || { first: Infinity, last: 0 };
    d.first = Math.min(d.first, ss.start - key); d.last = Math.max(d.last, ss.end - key);
    perDay.set(key, d);
  }
  for (const [key, d] of Object.entries(daily || {})) {
    const ks = Number(key) - DAY_SHIFT;
    if (ks < now - FREQ_WEEKS * 7 * DAY || perDay.has(ks) || d.first == null || d.last == null) continue;
    perDay.set(ks, { first: d.first * 1000 + DAY_SHIFT, last: d.last * 1000 + DAY_SHIFT });
  }
  const days = [...perDay.values()];
  const firstOn = days.length >= 3 ? median(days.map((d) => d.first)) : null;
  const lastOff = days.length >= 3 ? median(days.map((d) => d.last)) : null;
  const dayMinutes = (back) => {
    const start = startOfDay(now) - back * DAY;
    const wd = (new Date(start).getDay() + 6) % 7;
    return (u[String(weekStartOf(start))] || []).slice(wd * 24, wd * 24 + 24).reduce((a, b) => a + b, 0);
  };
  const togetherToday = dayMinutes(0);
  const togetherWeek = Array.from({ length: 7 }, (_, i) => dayMinutes(i)).reduce((a, b) => a + b, 0);
  return { sum, weeks, total, hours, daysTot, coveredDays, thisWeek, prevSame, chance, talk, devP, devM, firstOn, lastOff, togetherToday, togetherWeek };
}
const careBus = createBus();
const getNotes = () => Data.load(k("vipNotes")) || {};
function addNote(uid, text) {
  const t = String(text || "").trim();
  if (!t) return;
  const all = getNotes();
  (all[uid] ||= []).unshift({ id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, at: Date.now(), text: t.slice(0, 4000) });
  Data.save(k("vipNotes"), all);
  careBus.emit();
}
function deleteNote(uid, nid) {
  const all = getNotes();
  all[uid] = (all[uid] || []).filter((n) => n.id !== nid);
  if (!all[uid].length) delete all[uid];
  Data.save(k("vipNotes"), all);
  careBus.emit();
}
const getDates = () => Data.load(k("vipDates")) || {};
function setDates(uid, patch) {
  const all = getDates();
  all[uid] = { ...(all[uid] || {}), ...patch };
  Data.save(k("vipDates"), all);
  careBus.emit();
}
const friendsSince = (uid) => { const t = Date.parse(safe(() => RelationshipStore?.getSince?.(uid)) || ""); return isFriendOf(uid) && t ? t : null; };
function datesOn(uid, day) {
  const out = [];
  const d = day.getDate(), m = day.getMonth() + 1, y = day.getFullYear();
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const falls = (dd, mm) => (dd === d && mm === m) || (!leap && dd === 29 && mm === 2 && d === 28 && m === 2);
  const dd = getDates()[uid] || {};
  const b = dd.birthday;
  if (b && falls(b.d, b.m)) out.push({ key: "birthday", kind: "birthday", years: b.y && b.y < y ? y - b.y : null });
  const fs = friendsSince(uid);
  if (fs) { const f = new Date(fs); if (falls(f.getDate(), f.getMonth() + 1) && f.getFullYear() < y) out.push({ key: "friends", kind: "friends", years: y - f.getFullYear() }); }
  for (const c of dd.custom || []) {
    if (!falls(c.d, c.m)) continue;
    if (c.yearly ? (!c.y || c.y <= y) : c.y === y) out.push({ key: `c:${c.id}`, kind: "custom", name: c.name, years: c.yearly && c.y && c.y < y ? y - c.y : null });
  }
  return out;
}
function dateText(uid, ev) {
  const name = nameOf(uid, getVipList()[uid] || {});
  if (ev.kind === "birthday") return ev.years ? L(`Hoje é aniversário de ${name}: ${ev.years} anos!`, `It's ${name}'s birthday today: ${ev.years}!`) : L(`Hoje é aniversário de ${name}!`, `It's ${name}'s birthday today!`);
  if (ev.kind === "friends") return L(`Hoje faz ${ev.years} ${plural(ev.years, "ano", "anos")} que você e ${name} são amigos.`, `You and ${name} have been friends for ${ev.years} ${plural(ev.years, "year", "years")} today.`);
  return ev.years ? L(`Hoje: ${ev.name} (${name}) · faz ${ev.years} ${plural(ev.years, "ano", "anos")}`, `Today: ${ev.name} (${name}) · ${ev.years} ${plural(ev.years, "year", "years")}`) : L(`Hoje: ${ev.name} (${name})`, `Today: ${ev.name} (${name})`);
}
function checkDates() {
  const s = getSettings();
  const now = new Date();
  if (s.datesNotifyAt) {
    const [hh, mm] = String(s.datesNotifyAt).split(":").map(Number);
    const at = new Date(now);
    at.setHours(hh || 0, mm || 0, 0, 0);
    if (now < at) return;
  }
  const fired = Data.load(k("vipDatesFired")) || {};
  const dayKey = isoDay(now.getTime());
  let changed = false;
  for (const uid of Object.keys(getVipList())) {
    for (const ev of datesOn(uid, now)) {
      const key = `${dayKey}|${uid}|${ev.key}`;
      if (fired[key]) continue;
      fired[key] = Date.now();
      changed = true;
      notify({ title: L("Data importante", "Important date"), text: dateText(uid, ev), icon: avatarOf(UserStore?.getUser?.(uid), uid), onClick: () => openApp([{ type: "home" }, { type: "vip" }, { type: "vipPerson", userId: uid }, { type: "vipNotes", userId: uid }]), toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound });
    }
  }
  if (changed) {
    const old = isoDay(now.getTime() - 40 * DAY);
    for (const key of Object.keys(fired)) if (key.slice(0, 10) < old) delete fired[key];
    Data.save(k("vipDatesFired"), fired);
  }
}
let unusualCache = null;
const unusualState = () => (unusualCache ??= Data.load(k("vipUnusual")) || {});
function markUnusual(uid, field, value) { const st = unusualState(); (st[uid] ||= {})[field] = value; Data.save(k("vipUnusual"), st); }
function checkOddHour(uid) {
  if (!vipFlag(uid, "notifyUnusual")) return;
  if (Date.now() - (unusualState()[uid]?.odd || 0) < 6 * 3600000) return;
  const r = routineOf(uid);
  if (r.coveredDays < 7 || r.total < 20 * 60) return;
  const hr = new Date().getHours();
  const share = (r.hours[hr] + 0.5 * r.hours[(hr + 23) % 24] + 0.5 * r.hours[(hr + 1) % 24]) / r.total;
  if (share >= 0.01) return;
  markUnusual(uid, "odd", Date.now());
  const s = getSettings();
  const name = nameOf(uid, getVipList()[uid] || {});
  notify({ title: L("Fora do normal", "Out of the ordinary"), text: L(`${name} ficou online às ${pad(hr)}h, um horário em que quase nunca fica online.`, `${name} came online at ${pad(hr)}:00, a time they're almost never online.`), icon: avatarOf(UserStore?.getUser?.(uid), uid), onClick: () => openVip(uid), toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound });
}
function checkLongOnline() {
  const today = startOfDay(Date.now());
  const dayKey = isoDay(today);
  const events = loadVip().events;
  const s = getSettings();
  for (const uid of Object.keys(getVipList())) {
    if (!vipFlag(uid, "notifyLong") || unusualState()[uid]?.long === dayKey) continue;
    const st = rawPresence(uid)?.status;
    if (!st || st === "offline") continue;
    const r = routineOf(uid);
    if (r.coveredDays < 7 || !r.total) continue;
    const avg = (r.total / r.coveredDays) * 60000;
    const ms = onlineMs(uid, events, today);
    if (avg < 10 * 60000 || ms < Math.max(avg * 2, avg + 2 * 3600000)) continue;
    markUnusual(uid, "long", dayKey);
    const name = nameOf(uid, getVipList()[uid] || {});
    notify({ title: L("Fora do normal", "Out of the ordinary"), text: L(`${name} está online há ${fmtDur(ms)} hoje, bem mais que o normal (${fmtDur(avg)} por dia).`, `${name} has been online for ${fmtDur(ms)} today, far more than usual (${fmtDur(avg)} a day).`), icon: avatarOf(UserStore?.getUser?.(uid), uid), onClick: () => openVip(uid), toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound });
  }
}
const REPLY_MAX = 400;
const REPLY_IDLE = 15 * 60000;
const REPLY_CAP = 6 * 3600000;
let replyCache = null;
let replyTimer = null;
const getReplies = () => (replyCache ??= Data.load(k("vipReplies")) || {});
function flushReplies() { clearTimeout(replyTimer); replyTimer = null; if (replyCache) Data.save(k("vipReplies"), replyCache); }
function recordReply(uid, mine, at) {
  const all = getReplies();
  const arr = all[uid] || (all[uid] = []);
  arr.push([at, mine ? 1 : 0]);
  if (arr.length > REPLY_MAX) arr.splice(0, arr.length - REPLY_MAX);
  clearTimeout(replyTimer);
  replyTimer = setTimeout(flushReplies, 3000);
}
function replyStats(list, now = Date.now()) {
  const arr = [...(list || [])].sort((a, b) => a[0] - b[0]);
  const since = now - 30 * DAY;
  const theirs = [], mine = [];
  let i = 0;
  while (i < arr.length) {
    const opening = i === 0 || arr[i][0] - arr[i - 1][0] >= REPLY_IDLE;
    if (!opening) { i++; continue; }
    const opener = arr[i][1], openAt = arr[i][0];
    let j = i;
    while (j + 1 < arr.length && arr[j + 1][1] === opener && arr[j + 1][0] - arr[j][0] < REPLY_IDLE) j++;
    const next = arr[j + 1];
    if (next && next[1] !== opener) {
      const gap = next[0] - openAt;
      if (openAt >= since && gap > 0 && gap <= REPLY_CAP) (next[1] ? mine : theirs).push(gap);
    }
    i = j + 1;
  }
  return { theirs: theirs.length >= 3 ? median(theirs) : null, mine: mine.length >= 3 ? median(mine) : null, nTheirs: theirs.length, nMine: mine.length };
}
function agoraOf(id, online) {
  const r = routineOf(id);
  if (online) return r.lastOff != null ? L(`Costuma sair por volta das ${fmtClock(r.lastOff)}`, `Usually leaves around ${fmtClock(r.lastOff)}`) : null;
  const parts = [];
  if (r.firstOn != null) parts.push(L(`costuma entrar por volta das ${fmtClock(r.firstOn)}`, `usually comes online around ${fmtClock(r.firstOn)}`));
  const max = Math.max(...r.hours);
  if (r.coveredDays >= 3 && max > 0) {
    const nowH = new Date().getHours();
    for (let i = 1; i <= 12; i++) {
      const hr = (nowH + i) % 24;
      if (r.hours[hr] >= max * 0.5) { parts.push(L(`provável voltar por volta das ${hr}h`, `likely back around ${hr}:00`)); break; }
    }
  }
  if (!parts.length) return null;
  const txt = parts.join(" · ");
  return txt.charAt(0).toUpperCase() + txt.slice(1);
}
const profileBus = createBus();
const getProfileLog = () => Data.load(k("vipProfileLog")) || [];
function addProfileEvents(evs) {
  if (!evs.length) return;
  Data.save(k("vipProfileLog"), [...evs, ...getProfileLog()].slice(0, 1000));
  profileBus.emit();
  safe(() => updateSnipeBadge());
}
const unseenProfile = (seen, userId) => getProfileLog().filter((e) => e.at > seen && isVip(e.userId) && (!userId || e.userId === userId)).length;
const newProfileCount = () => unseenProfile(seenOf("vipHist:profile"));
const getIdentitySnap = () => Data.load(k("vipIdentity")) || {};
function identityOf(id) {
  const u = UserStore?.getUser?.(id);
  if (!u) return null;
  return { username: u.username || null, globalName: u.globalName ?? u.global_name ?? null, avatar: u.avatar || null };
}
function diffIdentity(id, before, now, away) {
  const out = [];
  const at = Date.now();
  if (before.globalName !== now.globalName) {
    if (before.globalName && now.globalName) out.push({ userId: id, at, field: "name", from: before.globalName, to: now.globalName, away });
    else if (!before.globalName && now.globalName && before.nameNull) out.push({ userId: id, at, field: "name", from: null, to: now.globalName, away });
  }
  if (before.username !== now.username && before.username && now.username) out.push({ userId: id, at, field: "username", from: before.username, to: now.username, away });
  if (before.avatar !== now.avatar) out.push({ userId: id, at, field: "avatar", from: before.avatar, to: now.avatar, away });
  return out;
}
const NAME_CONFIRM = 30 * 60000;
const namePending = new Map();
const idKey = (x) => `${x?.username || ""}|${x?.globalName || ""}|${x?.avatar || ""}`;
const idStale = new Map();
const idVerifyQueue = new Map();
const idLastVerify = new Map();
let idVerifyRunning = false;
function queueIdentityVerify(id, away, audit) {
  if (!idVerifyQueue.has(id)) idVerifyQueue.set(id, { away, audit });
  else if (audit) idVerifyQueue.get(id).audit = true;
  if (!idVerifyRunning) runIdentityVerify();
}
async function runIdentityVerify() {
  idVerifyRunning = true;
  try {
    while (idVerifyQueue.size && lurkAlive) {
      const [id, job] = idVerifyQueue.entries().next().value;
      idVerifyQueue.delete(id);
      const wait = 60000 - (Date.now() - (idLastVerify.get(id) || 0));
      if (wait > 0 && !job.audit) { later(() => queueIdentityVerify(id, job.away, false), wait); continue; }
      idLastVerify.set(id, Date.now());
      let user = null;
      try {
        const res = await bgGet({ url: `/users/${id}`, oldFormErrors: true });
        user = res?.body || null;
      } catch (e) {
        if ((e?.status || e?.statusCode) === 429) { idLastVerify.delete(id); later(() => queueIdentityVerify(id, job.away, job.audit), Math.max(30000, apiState.until - Date.now()) + 2000); }
        else Logger.warn?.("identity verify", e?.status || e);
      }
      if (user?.id === id) safe(() => applyVerifiedIdentity(id, user, job));
      await new Promise((r) => setTimeout(r, 1200));
    }
  } finally { idVerifyRunning = false; }
}
function applyVerifiedIdentity(id, user, job) {
  if (!isVip(id)) return;
  const real = { username: user.username || null, globalName: user.global_name ?? user.globalName ?? null, avatar: user.avatar ?? null };
  const store = identityOf(id);
  if (store && idKey(store) !== idKey(real)) idStale.set(id, idKey(store)); else idStale.delete(id);
  const snap = getIdentitySnap();
  let before = snap[id];
  if (job.audit) {
    const log = getProfileLog();
    const drop = new Set();
    for (const [field, val] of [["name", real.globalName], ["username", real.username], ["avatar", real.avatar]]) {
      const i = log.findIndex((e) => e.userId === id && e.field === field);
      if (i >= 0 && (log[i].to || null) !== (val || null) && (log[i].from || null) === (val || null)) drop.add(i);
    }
    if (drop.size) {
      Data.save(k("vipProfileLog"), log.filter((_, i) => !drop.has(i)));
      profileBus.emit();
      before = { ...(before || {}), ...real };
    }
  }
  const evs = [];
  if (before) {
    const at = Date.now();
    if ((before.globalName || null) !== (real.globalName || null)) evs.push({ userId: id, at, field: "name", from: before.globalName || null, to: real.globalName || null, away: job.away });
    if (before.username && real.username && before.username !== real.username) evs.push({ userId: id, at, field: "username", from: before.username, to: real.username, away: job.away });
    if ((before.avatar || null) !== (real.avatar || null)) evs.push({ userId: id, at, field: "avatar", from: before.avatar || null, to: real.avatar || null, away: job.away });
  }
  safe(() => syncProfileMedia(id, "avatar", real.avatar, before?.avatar));
  if (before && (before.globalName !== real.globalName || before.username !== real.username)) safe(() => findUserDir(id, false));
  if (!snap[id] || idKey(snap[id]) !== idKey(real) || snap[id].nameNull) { snap[id] = real; Data.save(k("vipIdentity"), snap); }
  addProfileEvents(evs);
}
function checkIdentities(away, audit) {
  if (RestAPI?.get) {
    const snap = getIdentitySnap();
    for (const id of Object.keys(getVipList())) {
      const now = identityOf(id);
      if (!now && !audit) continue;
      if (audit || !snap[id]) { queueIdentityVerify(id, away, audit); continue; }
      const key = idKey(now);
      if (key === idKey(snap[id]) || key === idStale.get(id)) continue;
      queueIdentityVerify(id, away, false);
    }
    safe(() => cleanNameFlicker());
    safe(() => cleanStaleFlips());
    return;
  }
  const snap = getIdentitySnap();
  const evs = [];
  let changed = false;
  for (const id of Object.keys(getVipList())) {
    let now = identityOf(id);
    if (!now) continue;
    const before = snap[id];
    if (before?.globalName && !now.globalName) {
      const pend = namePending.get(id) || namePending.set(id, { from: before.globalName, since: Date.now() }).get(id);
      if (Date.now() - pend.since >= NAME_CONFIRM) {
        namePending.delete(id);
        evs.push({ userId: id, at: pend.since, field: "name", from: pend.from, to: null, away });
        snap[id] = { ...before, globalName: null, nameNull: true };
        changed = true;
      }
      now = { ...now, globalName: snap[id].globalName, nameNull: snap[id].nameNull };
    } else {
      namePending.delete(id);
      if (before && !before.globalName && !now.globalName) now = { ...now, nameNull: before.nameNull };
    }
    if (before) evs.push(...diffIdentity(id, before, now, away));
    safe(() => syncProfileMedia(id, "avatar", now.avatar, before?.avatar));
    if (before && (before.globalName !== now.globalName || before.username !== now.username)) safe(() => findUserDir(id, false));
    if (!before || before.username !== now.username || before.globalName !== now.globalName || before.avatar !== now.avatar) { snap[id] = now; changed = true; }
  }
  safe(() => cleanNameFlicker());
  if (changed) Data.save(k("vipIdentity"), snap);
  addProfileEvents(evs);
}
function cleanNameFlicker() {
  if (Data.load(k("nameFlickerClean1"))) return;
  const log = getProfileLog();
  const drop = new Set();
  const patch = new Map();
  const byUser = new Map();
  log.forEach((e, i) => { if (e.field === "name") (byUser.get(e.userId) || byUser.set(e.userId, []).get(e.userId)).push(i); });
  for (const idx of byUser.values()) {
    const sorted = idx.slice().sort((a, b) => log[a].at - log[b].at);
    for (let j = 0; j < sorted.length; j++) {
      const a = log[sorted[j]], nxt = sorted[j + 1] != null ? log[sorted[j + 1]] : null;
      if (a.from && !a.to && nxt && !nxt.from && nxt.to) {
        if (nxt.to === a.from) { drop.add(sorted[j]); drop.add(sorted[j + 1]); }
        else { drop.add(sorted[j]); patch.set(sorted[j + 1], { ...nxt, from: a.from }); }
        j++;
        continue;
      }
      if (!a.from || !a.to) drop.add(sorted[j]);
    }
  }
  if (drop.size || patch.size) { Data.save(k("vipProfileLog"), log.map((e, i) => patch.get(i) || e).filter((_, i) => !drop.has(i))); profileBus.emit(); }
  Data.save(k("nameFlickerClean1"), Date.now());
}
function cleanStaleFlips() {
  if (Data.load(k("staleFlipClean1"))) return;
  const log = getProfileLog();
  const batch = new Map();
  for (const e of log) if (e.field === "name" || e.field === "avatar" || e.field === "username") (batch.get(e.at) || batch.set(e.at, new Set()).get(e.at)).add(e.userId);
  const drop = new Set();
  const groups = new Map();
  log.forEach((e, i) => { if (e.field === "name" || e.field === "avatar" || e.field === "username") { const g = `${e.userId}:${e.field}`; (groups.get(g) || groups.set(g, []).get(g)).push(i); } });
  for (const idx of groups.values()) {
    const seq = idx.slice().sort((a, b) => log[a].at - log[b].at);
    for (let j = 0; j + 1 < seq.length; j++) {
      const a = log[seq[j]], b = log[seq[j + 1]];
      if ((a.from || null) === (b.to || null) && (a.to || null) === (b.from || null) && (batch.get(a.at)?.size > 1 || batch.get(b.at)?.size > 1)) { drop.add(seq[j]); drop.add(seq[j + 1]); j++; }
    }
  }
  if (drop.size) { Data.save(k("vipProfileLog"), log.filter((_, i) => !drop.has(i))); profileBus.emit(); }
  Data.save(k("staleFlipClean1"), Date.now());
}
let identityTimer = null;
function onUserStoreChange() {
  if (account && realId() && realId() !== account) { later(() => checkAccount(), 1500); return; }
  if (identityTimer) return;
  identityTimer = setTimeout(() => { identityTimer = null; safe(() => checkIdentities(false)); }, 1500);
}
const getProfileWatch = () => Data.load(k("profileWatch")) || null;
function setProfileWatch(id) { Data.save(k("profileWatch"), id); profileBus.emit(); if (id) safe(() => checkWatchedProfile()); }
const getWatchSnap = () => Data.load(k("profileWatchSnap")) || {};
const connKey = (c) => `${c.type}:${c.id || c.name}`;
function diffWatched(id, before, now, away) {
  const out = [];
  const at = Date.now();
  for (const f of ["bio", "pronouns", "banner"]) if (now[f] !== undefined && before[f] !== undefined && (before[f] || null) !== (now[f] || null)) out.push({ userId: id, at, field: f, from: before[f] || null, to: now[f] || null, away });
  if (!Array.isArray(now.connected) || !Array.isArray(before.connected)) return out;
  const b = new Map((before.connected || []).map((c) => [connKey(c), c]));
  const n = new Map((now.connected || []).map((c) => [connKey(c), c]));
  for (const [key, c] of n) if (!b.has(key)) out.push({ userId: id, at, field: "connection", action: "added", conn: c, away });
  for (const [key, c] of b) if (!n.has(key)) out.push({ userId: id, at, field: "connection", action: "removed", conn: c, away });
  return out;
}
function applyWatchedProfile(id, prof, away) {
  const snaps = getWatchSnap();
  const prev = snaps[id] || {};
  const pick = (f) => (prof[f] !== undefined ? prof[f] || null : prev[f]);
  const now = { bio: pick("bio"), pronouns: pick("pronouns"), banner: pick("banner"), connected: Array.isArray(prof.connected) ? prof.connected : prev.connected, at: Date.now() };
  if (snaps[id]) addProfileEvents(diffWatched(id, snaps[id], now, away));
  if (now.banner !== undefined) safe(() => syncProfileMedia(id, "banner", now.banner, prev.banner));
  snaps[id] = now;
  Data.save(k("profileWatchSnap"), snaps);
}
async function checkWatchedProfile() {
  const id = getProfileWatch();
  if (!id || !isVip(id) || !RestAPI) return;
  try {
    const res = await bgGet({ url: `/users/${id}/profile`, query: { with_mutual_guilds: false, with_mutual_friends: false }, oldFormErrors: true });
    const body = res?.body || res;
    if (body && typeof body === "object") applyWatchedProfile(id, profileFromBody(body), false);
  } catch (e) { diag.profileWatch = `${e?.status || ""} ${e?.message || e}`.slice(0, 200); saveDiag(); }
}
const SERVER_EVERY = 3600000;
const getGuildTrack = () => Data.load(k("vipGuilds")) || {};
const myGuildIds = () => new Set(Object.keys(safe(() => GuildStore?.getGuilds?.()) || {}));
const guildNameOf = (gid, fallback) => safe(() => GuildStore?.getGuild?.(gid)?.name) || fallback || L("servidor", "server");
const tsOf = (v) => { const t = typeof v === "number" ? v : Date.parse(v || ""); return Number.isFinite(t) && t > 0 ? t : null; };
const localJoinedAt = (gid, uid) => tsOf(safe(() => GuildMemberStore?.getMember?.(gid, uid)?.joinedAt));
const pauseMs = (ms) => new Promise((r) => setTimeout(r, ms));
function rateLimited(e) {
  if ((e?.status || e?.statusCode) !== 429) return false;
  profilePauseUntil = Date.now() + (Number(e?.body?.retry_after || e?.retry_after) || 30) * 1000 + 1000;
  return true;
}
async function fetchMutualGuilds(uid) {
  const res = await bgGet({ url: `/users/${uid}/profile`, query: { with_mutual_guilds: true, with_mutual_friends: false }, oldFormErrors: true });
  const body = res?.body || res;
  return Array.isArray(body?.mutual_guilds) ? body.mutual_guilds.map((g) => g?.id).filter(Boolean) : null;
}
async function fetchJoinedAt(uid, gid) {
  const res = await bgGet({ url: `/users/${uid}/profile`, query: { guild_id: gid, with_mutual_guilds: false, with_mutual_friends: false }, oldFormErrors: true });
  const body = res?.body || res;
  return tsOf(body?.guild_member?.joined_at);
}
function notifyServerEvent(e) {
  const s = getSettings();
  const name = nameOf(e.userId, getVipList()[e.userId] || {});
  const text = e.field === "guildJoin"
    ? L(`${name} entrou no servidor ${e.guildName}.`, `${name} joined the server ${e.guildName}.`)
    : e.joinedAt ? L(`${name} saiu do servidor ${e.guildName} depois de ficar cerca de ${fmtDur(leaveStay(e))} lá.`, `${name} left the server ${e.guildName} after about ${fmtDur(leaveStay(e))} there.`)
    : L(`${name} saiu do servidor ${e.guildName}.`, `${name} left the server ${e.guildName}.`);
  notify({ title: L("Servidor em comum", "Shared server"), text, icon: avatarOf(UserStore?.getUser?.(e.userId), e.userId), onClick: () => openVip(e.userId), toast: s.vipToast, desktop: s.vipDesktop, sound: s.vipSound });
}
const leaveStay = (e) => Math.max(0, (e.leftFrom + e.leftTo) / 2 - e.joinedAt);
let serversBusy = false;
async function checkServers() {
  if (serversBusy || !RestAPI || Date.now() < profilePauseUntil) return;
  const mine = myGuildIds();
  if (!mine.size) return;
  serversBusy = true;
  try {
    const track = getGuildTrack();
    const vips = Object.keys(getVipList()).filter((id) => vipFlag(id, "notifyServers"));
    for (const id of Object.keys(track)) if (!vips.includes(id)) delete track[id];
    let backfill = 1;
    let stop = false;
    for (const uid of vips) {
      if (!lurkAlive || stop) break;
      const now = Date.now();
      let ids = null;
      try { ids = await fetchMutualGuilds(uid); } catch (e) { if (rateLimited(e)) break; }
      if (!ids) { await pauseMs(3000); continue; }
      const prev = track[uid];
      const cur = new Set(ids);
      const next = { checkedAt: now, mine: [...mine], guilds: {} };
      const evs = [];
      for (const gid of cur) {
        const old = prev?.guilds?.[gid];
        if (old) { next.guilds[gid] = { ...old, name: guildNameOf(gid, old.name), joinedAt: old.joinedAt || localJoinedAt(gid, uid) }; continue; }
        const g = { name: guildNameOf(gid), joinedAt: localJoinedAt(gid, uid) };
        if (prev && (prev.mine || []).includes(gid) && !isIgnoredGuild(gid)) {
          if (!g.joinedAt && !stop) { try { g.joinedAt = await fetchJoinedAt(uid, gid); } catch (e) { if (rateLimited(e)) stop = true; } await pauseMs(2000); }
          const fresh = !g.joinedAt || g.joinedAt >= prev.checkedAt - 10 * 60000;
          if (fresh) evs.push({ userId: uid, at: g.joinedAt || now, field: "guildJoin", guildId: gid, guildName: g.name, ...(g.joinedAt ? {} : { joinFrom: prev.checkedAt, joinTo: now }) });
        }
        next.guilds[gid] = g;
      }
      if (prev) for (const [gid, old] of Object.entries(prev.guilds || {})) {
        if (cur.has(gid) || !mine.has(gid) || isIgnoredGuild(gid)) continue;
        evs.push({ userId: uid, at: now, field: "guildLeave", guildId: gid, guildName: guildNameOf(gid, old.name), joinedAt: old.joinedAt || null, leftFrom: prev.checkedAt, leftTo: now });
      }
      if (backfill > 0 && !stop) {
        const gid = Object.keys(next.guilds).find((x) => !next.guilds[x].joinedAt);
        if (gid) {
          backfill--;
          try { next.guilds[gid].joinedAt = await fetchJoinedAt(uid, gid); } catch (e) { if (rateLimited(e)) stop = true; }
          await pauseMs(2000);
        }
      }
      track[uid] = next;
      Data.save(k("vipGuilds"), track);
      if (evs.length) { addProfileEvents(evs); for (const e of evs) safe(() => notifyServerEvent(e)); }
      await pauseMs(3000);
    }
    Data.save(k("vipGuilds"), track);
  } finally { serversBusy = false; }
}
function onProfileFetched(a) {
  try {
    const id = a?.user?.id;
    if (!id || id !== getProfileWatch() || !Array.isArray(a.connected_accounts)) return;
    applyWatchedProfile(id, profileFromBody(a), false);
  } catch {}
}

const CALL_FILE = "LurkCalls";
const callData = { owner: null, sessions: [], totals: {}, timer: null, dirty: false };
function addToTotals(totals, p, at, ms, s) {
  const t = totals[p.id] || { ms: 0, calls: 0, firstAt: at, lastAt: 0 };
  t.ms += ms; t.calls += 1;
  t.firstAt = Math.min(t.firstAt || at, at);
  if (at >= t.lastAt) { t.lastAt = at; t.name = p.name || t.name; t.username = p.username || t.username; t.avatarURL = p.avatarURL || t.avatarURL; t.place = s ? { guildId: s.guildId || null, channelId: s.channelId || null, guildName: s.guildName || null, channelName: s.channelName || null } : t.place; }
  totals[p.id] = t;
}
function totalsFromSessions(sessions) {
  const totals = {};
  for (const s of [...sessions].reverse()) for (const p of s.peers || []) addToTotals(totals, p, s.leftAt, p.ms, s);
  return totals;
}
const callBus = createBus();
function loadCalls() {
  if (callData.owner === myId()) return callData;
  flushCalls();
  callData.owner = myId();
  callData.sessions = safe(() => RawData.load(CALL_FILE, `sessions_${myId()}`)) || [];
  const totals = safe(() => RawData.load(CALL_FILE, `totals_${myId()}`));
  callData.totals = totals || totalsFromSessions(callData.sessions);
  if (!totals && callData.sessions.length) { callData.dirty = true; flushCalls(); }
  return callData;
}
function flushCalls() {
  if (!callData.dirty || !callData.owner) return;
  clearTimeout(callData.timer);
  try {
    RawData.save(CALL_FILE, `sessions_${callData.owner}`, callData.sessions);
    RawData.save(CALL_FILE, `totals_${callData.owner}`, callData.totals);
  } catch (e) { Logger.error("calls save", e); }
  callData.dirty = false;
}
function saveCallsSoon() {
  callData.dirty = true;
  clearTimeout(callData.timer);
  callData.timer = setTimeout(flushCalls, 1500);
  callBus.emit();
}
const myCall = { sess: null };
function startMyCall(vs, already) {
  const now = Date.now();
  const present = usersInChannel(vs.channelId).filter((id) => id && id !== myId());
  myCall.sess = { ...placeOf(vs.guildId, vs.channelId), joinedAt: now, already: !!already, peers: Object.fromEntries(present.map((id) => [id, { since: now, ms: 0 }])) };
  callBus.emit();
}
function peerEnter(id) {
  const p = myCall.sess?.peers[id];
  if (!myCall.sess) return;
  if (!p) myCall.sess.peers[id] = { since: Date.now(), ms: 0 };
  else if (p.since == null) p.since = Date.now();
}
function peerLeave(id) {
  const p = myCall.sess?.peers[id];
  if (p && p.since != null) { p.ms += Date.now() - p.since; p.since = null; }
}
function endMyCall(cut) {
  const s = myCall.sess;
  if (!s) return;
  for (const id of Object.keys(s.peers)) peerLeave(id);
  myCall.sess = null;
  const peers = Object.entries(s.peers).filter(([, p]) => p.ms >= 1000).map(([id, p]) => {
    const u = UserStore?.getUser?.(id);
    return { id, ms: p.ms, name: nameOf(id), username: u?.username || null, avatarURL: avatarOf(u, id) };
  });
  const d = loadCalls();
  const leftAt = Date.now();
  for (const p of peers) addToTotals(d.totals, p, leftAt, p.ms, s);
  d.sessions = [{ ...s, peers, leftAt, cut: !!cut }, ...d.sessions].slice(0, limitOf("callMaxSessions", 50));
  saveCallsSoon();
}
function processMyCall(list) {
  if (!getSettings().trackMyCalls) return;
  const me = myId();
  for (const raw of list) {
    const vs = normVS(raw);
    if (!vs?.userId) continue;
    if (vs.userId === me) {
      if ((myCall.sess?.channelId || null) !== (vs.channelId || null)) {
        if (myCall.sess) endMyCall();
        if (vs.channelId) startMyCall(vs);
      }
    } else if (myCall.sess) {
      if (vs.channelId && vs.channelId === myCall.sess.channelId) peerEnter(vs.userId);
      else peerLeave(vs.userId);
    }
  }
  callBus.emit();
}
function initMyCall() {
  if (!getSettings().trackMyCalls) return;
  const vs = normVS(safe(() => VoiceStateStore?.getVoiceStateForUser?.(myId())));
  if (vs?.channelId) startMyCall(vs, true);
}

function callTotals() {
  const map = new Map();
  for (const [id, t] of Object.entries(loadCalls().totals || {})) map.set(id, { id, name: t.name, username: t.username, avatarURL: t.avatarURL, ms: t.ms, calls: t.calls, lastAt: t.lastAt, place: t.place ? placeLabel(t.place) : null });
  const add = (p, at, ms, place) => {
    const t = map.get(p.id) || { id: p.id, name: p.name, username: p.username, avatarURL: p.avatarURL, ms: 0, calls: 0, lastAt: 0, place: null };
    t.ms += ms; t.calls += 1;
    if (at > t.lastAt) { t.lastAt = at; t.place = place; t.name = p.name || t.name; t.avatarURL = p.avatarURL || t.avatarURL; }
    map.set(p.id, t);
  };
  if (myCall.sess) {
    for (const [id, p] of Object.entries(myCall.sess.peers)) {
      const ms = p.ms + (p.since != null ? Date.now() - p.since : 0);
      if (ms >= 1000) add({ id, name: nameOf(id), username: usernameOf(id), avatarURL: avatarOf(UserStore?.getUser?.(id), id) }, Date.now(), ms, placeLabel(myCall.sess));
    }
  }
  return [...map.values()].sort((a, b) => b.ms - a.ms);
}

const snipeBus = vipBus;
const activityAt = (m) => (m.kind === "reaction" ? m.removedAt || m.at : Math.max(lastChangeAtSafe(m), m.createdAt || 0));
function lastChangeAtSafe(m) { return Math.max(m.deletedAt || 0, m.edits?.length ? m.edits[m.edits.length - 1].at : 0); }
function vipFeedItems() {
  const seen = new Set();
  const out = getVipReactions().filter((r) => r.removedAt && isVip(r.userId));
  for (const m of loadVip().messages) {
    if (!isVip(m.userId) || seen.has(m.id)) continue;
    if (m.deletedAt || m.edits?.length || m.watched) { seen.add(m.id); out.push(m); }
  }
  return out.sort((a, b) => activityAt(b) - activityAt(a));
}
function isPrivateDM(m) {
  if (m.guildId) return false;
  const ch = safe(() => ChannelStore?.getChannel?.(m.channelId));
  return ch ? ch.type === 1 : !m.channelName;
}
function vipAllItems() {
  const seen = new Set();
  const out = [];
  for (const r of getVipReactions()) if (isVip(r.userId)) out.push(r);
  for (const m of loadVip().messages) {
    if (!isVip(m.userId) || seen.has(m.id)) continue;
    if (!m.deletedAt && !m.edits?.length && isPrivateDM(m)) continue;
    seen.add(m.id); out.push(m);
  }
  return out.sort((a, b) => activityAt(b) - activityAt(a));
}
const isFeedItem = (m) => (m.kind === "reaction" ? !!m.removedAt : !!(m.deletedAt || m.edits?.length || m.watched));
const unseenTyping = (seen) => new Set(getHistory().filter((r) => r.lastTypingAt > seen).map((r) => r.userId)).size;
const unseenMention = (type, seen) => (mentionData.owner ? mentionData.events : loadMentions().events).filter((e) => e.type === type && e.at > seen).length;
const unseenMentionsAll = (get) => MENTION_TYPES.reduce((n, t) => n + unseenMention(t, get(`mention:${t}`)), 0);
const unseenFirst = (seen) => getFirstContacts().filter((e) => e.at > seen).length;
const unseenReqs = (seen) => getCanceledReqs().filter((r) => (r.canceledAt || 0) > seen).length;
const unseenDeclined = (seen) => getDeclinedSent().filter((r) => (r.declinedAt || r.noticedAt || 0) > seen).length;
const unseenGaveUp = (get) => unseenFirst(get("contacts:first")) + unseenReqs(get("contacts:requests")) + unseenDeclined(get("contacts:declined"));
const unseenVipMsgs = (seen) => vipFeedItems().filter((m) => activityAt(m) > seen).length;
const unseenStatus = (seen) => loadVip().events.filter((e) => (e.type === "presence" || e.type === "invisible") && isVip(e.userId) && e.at > seen).length;
function vipVoiceSessions() {
  const live = [...vipVoice.values()].filter((v) => isVip(v.userId)).map((v) => ({ v, live: true }));
  const fin = (loadVip().voice || []).filter((v) => isVip(v.userId)).map((v) => ({ v, live: false }));
  return [...live, ...fin];
}
const unseenVoice = (seen) => vipVoiceSessions().filter(({ v }) => (v.joinedAt || 0) > seen).length;
const newVoiceCount = () => unseenVoice(seenOf("vipHist:calls"));
const lastChangeAt = (m) => Math.max(m.deletedAt || 0, m.edits?.length ? m.edits[m.edits.length - 1].at : 0);
const vipChanges = () => loadVip().messages.filter((m) => isVip(m.userId) && (m.deletedAt || m.edits?.length)).sort((a, b) => lastChangeAt(b) - lastChangeAt(a));
const newChangesCount = () => unseenVipMsgs(seenOf("vipHist:messages"));
const snipeCountFor = (channelId) => (channelId ? vipChanges().filter((m) => m.channelId === channelId).length : 0);

let snipeActive = false;
function snipeInterceptor(action) {
  try {
    if (!snipeActive || (action.type !== "MESSAGE_DELETE" && action.type !== "MESSAGE_UPDATE") || earlyHandled.has(action)) return false;
    const s = getSettings();
    if (!s.vipRecordMessages) return false;
    const id = action.id || action.message?.id;
    const cid = action.channelId || action.message?.channel_id;
    if (!id || !cid || isIgnoredPlace(cid, action.guildId || action.message?.guild_id)) return false;
    const m = safe(() => MessageStore?.getMessage?.(cid, id));
    const uid = m?.author?.id;
    if (!uid || !isVip(uid) || loadVip().messages.some((x) => x.id === id)) return false;
    const ch = ChannelStore?.getChannel?.(cid);
    const gid = ch?.guild_id || null;
    if (!gid && !s.vipRecordDMs) return false;
    const ts = m.timestamp?.toISOString?.() || (m.timestamp ? String(m.timestamp) : null);
    recordVipMessage({ id, author: { id: uid }, content: m.content || "", attachments: m.attachments || [], embeds: m.embeds || [], sticker_items: m.stickerItems || m.sticker_items || [], timestamp: ts }, cid, gid, ch);
  } catch {}
  return false;
}

const knownContacts = new Set();
const firstThrottle = new Map();
const getFirstContacts = () => (Data.load(k("firstContacts")) || []).filter((e) => e.via !== "message");
function saveFirstContacts(list) { Data.save(k("firstContacts"), list.slice(0, 2000)); reqBus.emit(); updateBadge(); safe(() => updateFriendsBadge()); }
function initKnownContacts() {
  safe(() => scanContactChannels());
  knownContacts.clear();
  for (const id of Data.load(k("knownContacts")) || []) knownContacts.add(id);
  const ids = safe(() => PrivateChannelSortStore?.getPrivateChannelIds?.()) || Object.keys(safe(() => ChannelStore?.getMutablePrivateChannels?.()) || {});
  for (const cid of ids) {
    const ch = ChannelStore?.getChannel?.(cid);
    if (ch?.type === 1 && ch.lastMessageId) (ch.recipients || []).forEach((r) => knownContacts.add(r));
  }
}
function rememberContact(id) {
  if (!id || knownContacts.has(id)) return;
  knownContacts.add(id);
  const saved = Data.load(k("knownContacts")) || [];
  saved.push(id);
  Data.save(k("knownContacts"), saved.slice(-5000));
}

function checkFirstContact(sess) {
  const s = getSettings();
  const { userId, channelId } = sess;
  if (!s.firstContactTrack || !s.friendsEnabled || !userId || userId === myId() || knownContacts.has(userId)) return;
  if (Date.now() - (firstThrottle.get(userId) || 0) < 30 * 60000) return;
  firstThrottle.set(userId, Date.now());
  let isRequest = false;
  try { isRequest = !!MessageRequestStore?.isMessageRequest?.(channelId); } catch {}
  const ev = { ...snapshotUser(userId), channelId, at: sess.startedAt, stoppedAt: sess.lastTypingAt, attempts: 1, via: "typing", isFriend: isFriendOf(userId), isRequest };
  saveFirstContacts([ev, ...getFirstContacts()]);
  notify({
    title: L("Novo contato", "New contact"),
    text: L(`${nameOf(userId, ev)} digitou pra você pela primeira vez e não enviou${ev.isFriend === false ? " (não é seu amigo)" : ""}`, `${nameOf(userId, ev)} typed to you for the first time and didn't send${ev.isFriend === false ? " (not a friend)" : ""}`),
    icon: ev.avatarURL, onClick: () => openDM(channelId, userId, false),
    toast: s.firstToast, desktop: s.firstDesktop, sound: s.firstSound,
  });
}

const gb = { container: null, root: null, itemClass: "", size: 40, logged: false };

function findHomeItem() {
  const home = document.querySelector('[data-list-item-id="guildsnav___home"]')
    || document.querySelector('[data-list-item-id$="___home"]');
  if (!home) return null;
  const isListItem = (el) => [...(el.classList || [])].some((c) => /^listItem_/.test(c));
  let item = null;
  for (let el = home; el && el !== document.body; el = el.parentElement) {
    if (isListItem(el)) { item = el; break; }
  }
  if (!item) {
    for (let el = home; el?.parentElement && el.parentElement !== document.body; el = el.parentElement) {
      const sibs = [...el.parentElement.children].filter((c) => c !== gb.container);
      if (sibs.length > 1) { item = el; break; }
    }
  }
  return item ? { home, item } : null;
}

function placeGuildBar() {
  if (!getSettings().showGuildBarAvatar) { unmountGuildBar(); return; }
  const found = findHomeItem();
  if (!found) {
    if (!gb.logged) {
      gb.logged = true;
      diag.guildBar = { error: "home button not found", navs: [...document.querySelectorAll("nav")].slice(0, 4).map((n) => outline(n)) };
      saveDiag();
    }
    return;
  }
  const { home, item } = found;
  if (gb.container?.isConnected && (item.nextElementSibling === gb.container || (gb.container.parentElement === item.parentElement && !mayMove("guildbar")))) return;

  if (!gb.container) {
    if (!ReactDOMClient?.createRoot) { diag.guildBar = { error: "createRoot unavailable" }; saveDiag(); return; }
    gb.container = document.createElement("div");
    gb.container.className = "dmtt-guildbar dmtt-empty-bar";
    gb.root = ReactDOMClient.createRoot(gb.container);
    gb.root.render(h(BarBoundary, null, h(GuildBarTyping)));
  }
  gb.itemClass = [...item.classList].find((c) => /^listItem_/.test(c)) || "";
  const w = Math.round(home.getBoundingClientRect().width);
  gb.size = w >= 24 && w <= 64 ? w : 40;
  gb.container.style.setProperty("--dmtt-size", `${gb.size}px`);
  item.insertAdjacentElement("afterend", gb.container);
  try {
    const gap = parseFloat(getComputedStyle(item.parentElement).rowGap) || 0;
    const mb = parseFloat(getComputedStyle(item).marginBottom) || 0;
    gb.container.style.marginTop = gap >= 4 || mb >= 4 ? "" : "8px";
    gb.container.style.marginBottom = gap >= 4 ? "" : "8px";
  } catch {}
  liveBus.emit();

  if (!gb.logged) {
    gb.logged = true;
    diag.guildBar = { ok: true, size: gb.size, itemClass: gb.itemClass, parent: outline(item.parentElement) };
    saveDiag();
  }
}
function alignGuildBar() {
  const mine = gb.container?.querySelector(".dmtt-item");
  const home = mine && findHomeItem()?.home;
  if (!home) return;
  const a = home.getBoundingClientRect(), b = mine.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const now = parseFloat(gb.container.style.getPropertyValue("--dmtt-dx")) || 0;
  const dx = Math.round((now + a.left + a.width / 2 - b.left - b.width / 2) * 2) / 2;
  if (dx !== now && Math.abs(dx) <= 24) gb.container.style.setProperty("--dmtt-dx", `${dx}px`);
}
function unmountGuildBar() {
  try { gb.root?.unmount(); } catch {}
  gb.container?.remove();
  gb.container = null;
  gb.root = null;
}

function useSelectedChannelId() {
  const [id, setId] = React.useState(() => SelectedChannelStore?.getChannelId?.());
  React.useEffect(() => {
    if (!SelectedChannelStore) return;
    const fn = () => setId(SelectedChannelStore.getChannelId());
    SelectedChannelStore.addChangeListener(fn);
    return () => SelectedChannelStore.removeChangeListener(fn);
  }, []);
  return id;
}

function TypingAvatar({ session, spinnerType }) {
  const ref = React.useRef(null);
  const u = UserStore?.getUser?.(session.userId);
  const ch = ChannelStore?.getChannel?.(session.channelId);
  const [src, setSrc] = React.useState(() => avatarOf(u, session.userId));
  const name = u?.globalName || u?.username || L("Alguém", "Someone");
  const isGroup = ch?.type === 3;
  const text = isGroup ? L(`${name} está digitando em ${channelLabel(ch)}...`, `${name} is typing in ${channelLabel(ch)}...`) : L(`${name} está digitando...`, `${name} is typing...`);
  const type = Spinner?.Type?.[spinnerType] ?? Spinner?.Type?.[DEFAULTS.spinnerType];

  React.useEffect(() => {
    let tip = null;
    try { if (ref.current) tip = UI.createTooltip(ref.current, text, { side: "right" }); } catch {}
    return () => { try { tip?.hide?.(); } catch {} };
  }, []);

  return h("div", { className: `${gb.itemClass} dmtt-li` },
    h("span", { className: "dmtt-pill" }),
    h("div", { ref, className: "dmtt-item", role: "button", "aria-label": text, onClick: () => openDM(session.channelId, session.userId, isGroup) },
      h("img", { className: "dmtt-avatar", src, alt: "", draggable: false, onError: () => setSrc(defaultAvatar(u, session.userId)) }),
      h("div", { className: "dmtt-overlay" }, Spinner ? h(Spinner, { type, animated: true }) : null),
    ),
  );
}

const RING_MAX = 3 * 60000;
const ringing = new Map();
function callerOf(channelId) {
  const me = myId();
  const states = safe(() => Object.values(VoiceStateStore?.getVoiceStatesForChannel?.(channelId) || {})) || [];
  const inCall = states.map((v) => v?.userId).find((id) => id && id !== me);
  if (inCall) return inCall;
  const ch = ChannelStore?.getChannel?.(channelId);
  return (ch?.recipients || ch?.rawRecipients?.map((r) => r.id) || []).find((id) => id !== me) || null;
}
function setRinging(channelId, list, senderId) {
  const me = myId();
  const on = Array.isArray(list) && list.includes(me);
  const had = ringing.has(channelId);
  if (on) {
    const prev = ringing.get(channelId);
    clearTimeout(prev?.timer);
    ringing.set(channelId, { channelId, userId: senderId || callerOf(channelId) || prev?.userId || null, at: prev?.at || Date.now(), timer: setTimeout(() => { ringing.delete(channelId); liveBus.emit(); }, RING_MAX) });
  } else if (had) {
    clearTimeout(ringing.get(channelId).timer);
    ringing.delete(channelId);
  }
  if (on || had) liveBus.emit();
}
function onCallEvent(e) {
  const channelId = e?.channelId || e?.channel_id;
  if (!channelId) return;
  if (e.type === "CALL_DELETE") return setRinging(channelId, []);
  const rings = e.ongoingRings || e.ongoing_rings;
  if (rings && typeof rings === "object" && !Array.isArray(rings)) {
    const sender = rings[myId()];
    return setRinging(channelId, Object.keys(rings).filter((id) => rings[id] != null), typeof sender === "string" ? sender : null);
  }
  const list = Array.isArray(rings) ? rings : e.ringing;
  if (Array.isArray(list)) setRinging(channelId, list);
}
function onRingVoiceStates(e) {
  if (!ringing.size) return;
  const me = myId();
  for (const v of e?.voiceStates || []) {
    const r = v?.channelId && ringing.get(v.channelId);
    if (!r) continue;
    if (v.userId === me) setRinging(v.channelId, []);
    else if (!r.userId) { r.userId = v.userId; liveBus.emit(); }
  }
}
function scanRinging() {
  const calls = safe(() => CallStore?.getCalls?.()) || safe(() => Object.values(CallStore?.getInternalState?.()?.calls || {})) || [];
  for (const c of calls) if (c?.channelId) setRinging(c.channelId, c.ringing);
}
function clearRinging() {
  for (const r of ringing.values()) clearTimeout(r.timer);
  ringing.clear();
}
function RingingAvatar({ ring }) {
  const ref = React.useRef(null);
  const u = ring.userId ? UserStore?.getUser?.(ring.userId) : null;
  const ch = ChannelStore?.getChannel?.(ring.channelId);
  const isGroup = ch?.type === 3;
  const [src, setSrc] = React.useState(() => (u ? avatarOf(u, ring.userId) : null) || defaultAvatar(u, ring.userId));
  React.useEffect(() => { if (u) setSrc(avatarOf(u, ring.userId)); }, [ring.userId]);
  const name = u?.globalName || u?.username || (isGroup ? channelLabel(ch) : L("Alguém", "Someone"));
  const text = isGroup ? L(`${name} está te ligando em ${channelLabel(ch)}`, `${name} is calling you in ${channelLabel(ch)}`) : L(`${name} está te ligando`, `${name} is calling you`);
  React.useEffect(() => {
    let tip = null;
    try { if (ref.current) tip = UI.createTooltip(ref.current, text, { side: "right" }); } catch {}
    return () => { try { tip?.hide?.(); } catch {} };
  }, [text]);
  return h("div", { className: `${gb.itemClass} dmtt-li dmtt-ring-li` },
    h("span", { className: "dmtt-pill dmtt-ring-pill" }),
    h("div", { ref, className: "dmtt-item dmtt-ring", role: "button", "aria-label": text, onClick: () => openDM(ring.channelId, ring.userId, isGroup) },
      h("img", { className: "dmtt-avatar", src, alt: "", draggable: false, onError: () => setSrc(defaultAvatar(u, ring.userId)) }),
      h("div", { className: "dmtt-overlay dmtt-ring-overlay" }, h(SIcon, { d: ICON_PHONE, size: 18, sw: 2.2 }))));
}
const ICON_PHONE = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2z";
class BarBoundary extends React.Component {
  constructor(p) { super(p); this.state = { err: 0 }; this.reset = () => { if (this.state.err) this.setState({ err: 0 }); }; }
  static getDerivedStateFromError() { return { err: Date.now() }; }
  componentDidCatch(e) { Logger.error("GuildBar", e); }
  componentDidMount() { this.unsub = liveBus.sub(this.reset); }
  componentWillUnmount() { try { this.unsub?.(); } catch {} }
  render() { return this.state.err ? null : this.props.children; }
}
function GuildBarTyping() {
  useBus(liveBus, settingsBus);
  const selected = useSelectedChannelId();
  const s = getSettings();
  const calls = [...ringing.values()].sort((a, b) => b.at - a.at);
  const list = [...sessions.values()]
    .filter((x) => x.kind !== "guild")
    .filter((x) => !(s.hideWhenChannelOpen && x.channelId === selected))
    .sort((a, b) => b.startedAt - a.startedAt);
  const empty = !list.length && !calls.length;
  if (gb.container) gb.container.classList.toggle("dmtt-empty-bar", empty);
  React.useLayoutEffect(() => { if (!empty) safe(() => alignGuildBar()); });
  if (empty) return null;
  return h(React.Fragment, null,
    calls.map((r) => h(RingingAvatar, { key: `ring-${r.channelId}`, ring: r })),
    list.map((x) => h(TypingAvatar, { key: x.key, session: x, spinnerType: s.spinnerType })));
}

function Icon({ d, size = 16 }) {
  return h("svg", { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true }, h("path", { fill: "currentColor", d }));
}
function SIcon({ d, size = 16, sw = 2 }) {
  return h("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true }, h("path", { d }));
}
const ICON_CHEVRON = "M9.3 5.3a1 1 0 0 1 1.4 0l6 6a1 1 0 0 1 0 1.4l-6 6a1 1 0 1 1-1.4-1.4l5.29-5.3-5.3-5.3a1 1 0 0 1 0-1.4Z";
const ICON_BACK = "M14.7 5.3a1 1 0 0 1 0 1.4L9.42 12l5.3 5.3a1 1 0 0 1-1.42 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0Z";
const ICON_X = "M17.3 18.7a1 1 0 0 0 1.4-1.4L13.42 12l5.3-5.3a1 1 0 0 0-1.42-1.4L12 10.58l-5.3-5.3a1 1 0 0 0-1.4 1.42L10.58 12l-5.3 5.3a1 1 0 1 0 1.42 1.4L12 13.42l5.3 5.3Z";
const ICON_CHECK = "M20.7 6.3a1 1 0 0 1 0 1.4l-10 10a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.4l4.3 4.29 9.3-9.3a1 1 0 0 1 1.4 0Z";


const SI = {
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
  bolt: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
  status: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  group: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  keyboard: "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8",
  at: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM16 12v1.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1",
  userPlus: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6",
  userX: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM16.5 7.5l6 6M22.5 7.5l-6 6",
  star: "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z",
  headset: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
  trash: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0",
  speaker: "M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14",
  sidebar: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18",
  moon: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z",
  archive: "M21 8v13H3V8M1 3h22v5H1zM10 12h4",
  ban: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM4.93 4.93l14.14 14.14",
  button: "M4 4h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM12 16v6M9 19h6",
  clock: "M3 12a9 9 0 1 0 2.6-6.4L3 8M3 3v5h5M12 7v5l3.5 2",
  ghost: "M12 2.5a7.5 7.5 0 0 0-7.5 7.5v11l2.5-1.8 2.5 1.8 2.5-1.8 2.5 1.8 2.5-1.8 2.5 1.8V10A7.5 7.5 0 0 0 12 2.5zM9.5 10v1.5M14.5 10v1.5",
  ninja: "M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19zM2.8 9.5h18.4v4.6H2.8zM7.5 11.8h3M13.5 11.8h3M21.2 9.5l1.8-1.6M21.2 14.1l1.8 1.6",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35",
  globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10M12 2c-2.5 2.7-4 6.2-4 10s1.5 7.3 4 10",
  personBell: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2.5M18 13.5a2.8 2.8 0 0 0-2.8 2.8v1.9l-1.2 1.3h8l-1.2-1.3v-1.9a2.8 2.8 0 0 0-2.8-2.8zM17 21.5h2",
  shield: "M12 2.5l7.5 3v6c0 4.6-3.2 8.4-7.5 10-4.3-1.6-7.5-5.4-7.5-10v-6z",
  storage: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6",
  refresh: "M21 12a9 9 0 1 1-2.64-6.36L21 8M21 3v5h-5",
  gallery: "M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM3 16l5-5 4 4 3-3 6 6M15.5 9.5a1.5 1.5 0 1 0 0-.01",
  notes: "M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v5h5M8.5 12h7M8.5 15.5h7M8.5 8.5h3",
  routine: "M8 2v3M16 2v3M4 5h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 10h18M7 14h2M11 14h2M15 14h2M7 17.5h2M11 17.5h2",
  hash: "M5 9h14M4 15h14M10 3 8 21M16 3l-2 18",
  person: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z",
};
const LURK_ICON = () => SI[getSettings().lurkIcon] || SI.ghost;
function IconTile({ name, color, size = 28 }) {
  return h("span", { className: "dmtt-tile", style: { background: color, width: size, height: size } }, h(SIcon, { d: SI[name] || SI.gear, size: Math.round(size * 0.6), sw: 2.2 }));
}

const DEVICE_ICON = {
  desktop: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 21h8M12 17v4",
  mobile: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  web: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10M12 2c-2.5 2.7-4 6.2-4 10s1.5 7.3 4 10",
  embedded: "M6 11h4M8 9v4M15 12h.01M18 10h.01M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.5 1.7L9 15h6l1.5 1.7A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5z",
  vr: "M3 8h18a1 1 0 0 1 1 1v6a2 2 0 0 1-2 2h-4l-2-3-2 3H4a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1z",
};
function Devices({ devices, size = 13 }) {
  const list = [...new Set(devices || [])].filter((d) => DEVICE_ICON[d] || DEVICE_PT[d]);
  if (!list.length) return null;
  return h("span", { className: "dmtt-devices" }, list.map((d) => DEVICE_ICON[d]
    ? h("span", { key: d, className: "dmtt-device", title: DEVICE_PT[d] || d }, h(SIcon, { d: DEVICE_ICON[d], size }))
    : h("span", { key: d, className: "dmtt-device" }, DEVICE_PT[d])));
}
function joinNodes(parts) {
  const out = [];
  parts.filter((x) => x !== null && x !== undefined && x !== false && x !== "").forEach((x, i) => {
    if (i) out.push(h("span", { key: `sep${i}`, className: "dmtt-sep" }, " · "));
    out.push(typeof x === "string" || typeof x === "number" ? h(React.Fragment, { key: `p${i}` }, String(x)) : React.cloneElement(x, { key: `p${i}` }));
  });
  return out;
}
const StatusWithDevices = ({ text, devices }) => h("span", { className: "dmtt-inline" }, text, h(Devices, { devices }));

const DOT_GEO = [[16, 6, 13, 5], [20, 6, 17, 5], [24, 8, 20, 7], [32, 10, 27, 8], [40, 12, 34, 10], [48, 12, 42, 10], [80, 16, 68, 14], [96, 20, 80, 18], [120, 24, 100, 20]];
function dotGeometry(size) {
  const g = DOT_GEO.reduce((best, x) => (Math.abs(x[0] - size) < Math.abs(best[0] - size) ? x : best));
  const f = size / g[0];
  return { dot: g[1] * f, center: g[2] * f, cut: g[3] * f };
}
function Avatar({ userId, url, status, size = 40 }) {
  const u = UserStore?.getUser?.(userId);
  const [src, setSrc] = React.useState(url || avatarOf(u, userId));
  const shown = status && status !== "unknown";
  const phone = status === "online" && !!safe(() => PresenceStore?.isMobileOnline?.(userId));
  const { dot, center, cut } = dotGeometry(size);
  const px = (n) => `${Math.round(n * 100) / 100}px`;
  let mask = null, box = null;
  if (shown && phone) {
    const w = dot, ht = dot * 1.5, gap = cut - dot / 2, left = center - w / 2, top = center + dot / 2 - ht;
    box = { width: w, height: ht, left, top };
    const hole = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'><mask id='m'><rect width='${size}' height='${size}' fill='white'/><rect x='${left - gap}' y='${top - gap}' width='${w + gap * 2}' height='${ht + gap * 2}' rx='${size * 0.13}' fill='black'/></mask><rect width='${size}' height='${size}' mask='url(#m)'/></svg>`;
    mask = `url("data:image/svg+xml,${encodeURIComponent(hole).replace(/'/g, "%27")}") 0 0 / 100% 100% no-repeat`;
  } else if (shown) {
    box = { width: dot, height: dot, left: center - dot / 2, top: center - dot / 2 };
    mask = `radial-gradient(circle at ${px(center)} ${px(center)}, transparent ${px(cut - 0.25)}, #000 ${px(cut + 0.25)})`;
  }
  return h("div", { className: "dmtt-av", style: { width: size, height: size } },
    h("img", { src, alt: "", style: mask ? { WebkitMask: mask, mask } : undefined, onError: () => setSrc(defaultAvatar(u, userId)) }),
    shown ? h("span", { className: `dmtt-dot dmtt-dot-${phone ? "phone" : status}`, style: box, title: STATUS_PT[status] }) : null);
}
function Segmented({ value, onChange, options }) {
  const ref = React.useRef(null);
  const [edge, setEdge] = React.useState("");
  const measure = () => {
    const el = ref.current;
    if (!el) return;
    const more = el.scrollWidth - el.clientWidth > 2;
    const left = more && el.scrollLeft > 2;
    const right = more && el.scrollLeft < el.scrollWidth - el.clientWidth - 2;
    const next = `${left ? "is-fade-left " : ""}${right ? "is-fade-right" : ""}`.trim();
    setEdge((cur) => (cur === next ? cur : next));
  };
  React.useLayoutEffect(() => {
    const el = ref.current;
    const btn = el?.querySelector(".dmtt-seg-btn.is-on");
    if (el && btn && el.scrollWidth > el.clientWidth) {
      const b = btn.offsetLeft, e = b + btn.offsetWidth;
      if (b < el.scrollLeft + 8) el.scrollLeft = Math.max(0, b - 24);
      else if (e > el.scrollLeft + el.clientWidth - 8) el.scrollLeft = e - el.clientWidth + 24;
    }
    measure();
  });
  const [hiddenAlert, setHiddenAlert] = React.useState("");
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const check = () => {
      let l = false, r = false;
      for (const b of el.querySelectorAll(".dmtt-seg-btn")) {
        if (!b.querySelector(".dmtt-seg-n.is-alert")) continue;
        if (b.offsetLeft < el.scrollLeft - 2) l = true;
        if (b.offsetLeft + b.offsetWidth > el.scrollLeft + el.clientWidth + 2) r = true;
      }
      const next = `${l ? "l" : ""}${r ? "r" : ""}`;
      setHiddenAlert((cur) => (cur === next ? cur : next));
    };
    check();
    el.addEventListener("scroll", check);
    return () => el.removeEventListener("scroll", check);
  });
  const onKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = options.findIndex(([v]) => v === value);
    const next = options[(i + (e.key === "ArrowRight" ? 1 : options.length - 1)) % options.length];
    if (!next) return;
    e.preventDefault();
    onChange(next[0]);
    requestAnimationFrame(() => ref.current?.querySelector(".dmtt-seg-btn.is-on")?.focus());
  };
  return h("div", { className: "dmtt-seg-wrap" },
    h("div", { ref, className: `dmtt-seg ${edge}`, role: "tablist", onScroll: measure, onKeyDown: onKey },
      options.map(([v, label, n, alert, tone]) => h("button", {
        key: v, role: "tab", "aria-selected": value === v, tabIndex: value === v ? 0 : -1,
        "aria-label": n && typeof label === "string" ? `${label} (${n}${alert ? L(" novos", " new") : ""})` : undefined,
        className: `dmtt-seg-btn ${value === v ? "is-on" : ""} ${tone === "live" ? "is-live" : ""}`, onClick: () => onChange(v), title: tone === "live" ? L("Tem VIP em call agora", "A VIP is in a call now") : undefined,
      }, tone === "live" ? h("span", { className: "dmtt-seg-live", "aria-hidden": "true" }) : null, label, n ? h("span", { className: `dmtt-seg-n ${alert ? "is-alert" : ""}`, "aria-hidden": "true" }, n) : null))),
    hiddenAlert.includes("l") ? h("span", { className: "dmtt-seg-alert is-left", "aria-hidden": "true" }) : null,
    hiddenAlert.includes("r") ? h("span", { className: "dmtt-seg-alert is-right", "aria-hidden": "true" }) : null);
}
function Chips({ value, onChange, options, label }) {
  return h("div", { className: "dmtt-chipbar", role: "radiogroup", "aria-label": label },
    options.map(([v, text, n, alert]) => h("button", {
      key: v, role: "radio", "aria-checked": value === v,
      className: `dmtt-filter ${value === v ? "is-on" : ""}`, onClick: () => onChange(v),
    }, text, n ? h("span", { className: `dmtt-filter-n ${alert ? "is-alert" : ""}` }, n) : null)));
}
function Search({ value, onChange, placeholder }) {
  return h("label", { className: "dmtt-search" },
    h(SIcon, { d: SI.search, size: 14 }),
    h("input", { placeholder: placeholder || L("Buscar", "Search"), value, onChange: (e) => onChange(e.target.value) }),
    value ? h("button", { className: "dmtt-search-x", onClick: () => onChange(""), title: L("Limpar", "Clear") }, h(Icon, { d: ICON_X, size: 10 })) : null);
}
const Empty = ({ icon, title, children }) => h("div", { className: "dmtt-empty" },
  icon ? h("div", { className: "dmtt-empty-ico" }, h(SIcon, { d: SI[icon], size: 28, sw: 1.6 })) : null,
  title ? h("div", { className: "dmtt-empty-title" }, title) : null,
  children ? h("div", null, children) : null);

function Group({ header, footer, children, flush }) {
  const kids = React.Children.toArray(children).filter(Boolean);
  if (!kids.length) return null;
  return h("section", { className: "dmtt-sec" },
    header ? h("div", { className: "dmtt-sec-h" }, header) : null,
    h("div", { className: `dmtt-group ${flush ? "is-flush" : ""}` }, kids),
    footer ? h("div", { className: "dmtt-sec-f" }, footer) : null);
}
function NavRow({ icon, color, avatar, title, subtitle, detail, badge, onClick, danger }) {
  return h("button", { className: `dmtt-row ${danger ? "is-danger" : ""}`, onClick },
    icon ? h(IconTile, { name: icon, color }) : avatar || null,
    h("span", { className: "dmtt-row-main" },
      h("span", { className: "dmtt-row-title" }, title),
      subtitle ? h("span", { className: "dmtt-row-sub" }, subtitle) : null),
    detail != null && detail !== "" ? h("span", { className: "dmtt-row-detail" }, detail) : null,
    badge ? h("span", { className: "dmtt-badge-red" }, badge > 99 ? "99+" : badge) : null,
    onClick ? h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })) : null);
}
function Switch({ checked, onChange, label }) {
  return h("button", { role: "switch", "aria-checked": !!checked, "aria-label": label, className: `dmtt-switch ${checked ? "is-on" : ""}`, onClick: (e) => { e.stopPropagation(); onChange(!checked); } }, h("span", { className: "dmtt-switch-knob" }));
}
function Stepper({ value, onChange, min = 0, max = 9999, step = 1, unit, label }) {
  const [draft, setDraft] = React.useState(String(value));
  React.useEffect(() => setDraft(String(value)), [value]);
  const clamp = (n) => Math.max(min, Math.min(max, Number.isFinite(n) ? n : min));
  const commit = (n) => { const v = clamp(n); setDraft(String(v)); if (v !== value) onChange(v); };
  return h("span", { className: "dmtt-stepper" },
    h("button", { className: "dmtt-step-btn", onClick: () => commit(Number(value) - step), disabled: value <= min, "aria-label": L("Diminuir", "Decrease") }, "−"),
    h("input", { value: draft, inputMode: "numeric", "aria-label": label, onChange: (e) => setDraft(e.target.value.replace(/[^0-9]/g, "")), onBlur: () => commit(parseInt(draft, 10)), onKeyDown: (e) => { if (e.key === "Enter") e.target.blur(); } }),
    unit ? h("span", { className: "dmtt-step-unit" }, unit) : null,
    h("button", { className: "dmtt-step-btn", onClick: () => commit(Number(value) + step), disabled: value >= max, "aria-label": L("Aumentar", "Increase") }, "+"));
}
const txt = (v) => (typeof v === "function" ? v() : v);
function SettingRow({ item }) {
  useBus(settingsBus);
  if (item.type === "custom") return item.render();
  const value = getSettings()[item.id];
  const apply = (v) => { setSetting(item.id, v); item.after?.(v); };
  const set = (v) => (v === true && item.confirmOn ? UI.showConfirmationModal(txt(item.confirmOn.title), txt(item.confirmOn.text), { danger: true, confirmText: txt(item.confirmOn.confirm), cancelText: L("Cancelar", "Cancel"), onConfirm: () => apply(v) }) : apply(v));
  if (item.type === "text") {
    return h("div", { className: "dmtt-row dmtt-row-col" },
      h("span", { className: "dmtt-row-title" }, txt(item.label)),
      h("input", { className: "dmtt-text", defaultValue: value || "", placeholder: txt(item.placeholder) || "", onBlur: (e) => set(e.target.value), onKeyDown: (e) => { if (e.key === "Enter") e.target.blur(); } }),
      item.note ? h("span", { className: "dmtt-row-sub" }, txt(item.note)) : null);
  }
  const control = item.type === "number" ? h(Stepper, { value: Number(value) || 0, onChange: set, min: item.min, max: item.max, step: item.step, unit: item.unit, label: txt(item.label) })
    : item.type === "select" ? h("select", { className: "dmtt-select", value, onChange: (e) => set(e.target.value) }, (typeof item.options === "function" ? item.options() : item.options).map(([v, l]) => h("option", { key: v, value: v }, txt(l))))
    : h(Switch, { checked: !!value, onChange: set, label: txt(item.label) });
  return h("div", { className: "dmtt-row", onClick: item.type === "switch" || !item.type ? () => set(!value) : undefined, style: { cursor: item.type === "switch" || !item.type ? "pointer" : "default" } },
    h("span", { className: "dmtt-row-main" },
      h("span", { className: "dmtt-row-title" }, txt(item.label)),
      item.note ? h("span", { className: "dmtt-row-sub" }, txt(item.note)) : null),
    control);
}
function Hero({ userId, url, status, name, username, chips, children, below, onAvatar }) {
  const av = h(Avatar, { userId, url, status, size: 72 });
  return h("div", { className: "dmtt-hero" },
    onAvatar ? h("button", { className: "dmtt-hero-av", onClick: onAvatar, title: L("Abrir o perfil no Discord", "Open their Discord profile"), "aria-label": L("Abrir o perfil no Discord", "Open their Discord profile") }, av) : av,
    h("div", { className: "dmtt-hero-name" }, name),
    username ? h("div", { className: "dmtt-hero-user" }, `@${username}`) : null,
    chips?.length ? h("div", { className: "dmtt-chips" }, chips.map((c, i) => h("span", { key: i, className: "dmtt-chip" }, c))) : null,
    below || null,
    children ? h("div", { className: "dmtt-actions" }, children) : null);
}
function ActionButton({ icon, label, onClick, tone }) {
  return h("button", { className: `dmtt-action ${tone ? `is-${tone}` : ""}`, onClick },
    h("span", { className: "dmtt-action-ico" }, icon),
    h("span", null, label));
}
function Stats({ items }) {
  return h("div", { className: "dmtt-stats", style: { gridTemplateColumns: `repeat(${items.length}, 1fr)` } },
    items.map(([v, l, open, tip]) => open ? h("button", { key: l, className: "dmtt-stat is-link", title: tip, onClick: open }, h("b", null, v), h("span", null, l, h(Icon, { d: ICON_CHEVRON, size: 10 }))) : h("div", { key: l, className: "dmtt-stat" }, h("b", null, v), h("span", null, l))));
}
function DayList({ items, getTime, render }) {
  return groupByDay(items, getTime).map((d) => h(Group, { key: d.label, header: d.label }, d.items.map(render)));
}
const confirmDanger = (title, text, onConfirm, confirmText) =>
  UI.showConfirmationModal(title, text, { danger: true, confirmText: confirmText || L("Apagar", "Delete"), cancelText: L("Cancelar", "Cancel"), onConfirm });

const NavCtx = React.createContext(null);
const useNav = () => React.useContext(NavCtx);
function useNavState(key, init) {
  const nav = useNav();
  const entry = nav?.stack?.[nav.stack.length - 1];
  const field = `_${key}`;
  const [v, setV] = React.useState(() => (entry && field in entry ? entry[field] : typeof init === "function" ? init() : init));
  const set = React.useCallback((x) => { setV(x); if (entry) entry[field] = x; }, [entry, field]);
  return [v, set];
}

const NAMES = {
  home: () => L("Hoje", "Today"),
  friends: () => L("Solicitações", "Requests"),
  spamFilter: () => L("Filtro anti-spam", "Spam filter"),
  spam: () => "Spam",
  typing: () => L("Digitou e apagou", "Typed & quit"),
  mentions: () => L("Menções", "Mentions"),
  contacts: () => L("Desistiram", "Gave up"),
  snipe: () => L("Feed VIP", "VIP feed"),
  vip: () => L("Lista VIP", "VIP list"),
  calls: () => L("Tempo em call", "Call time"),
  settings: () => L("Ajustes", "Settings"),
  week: () => L("Resumo da semana", "Week in review"),
  alerts: () => L("Alertas recentes", "Recent alerts"),
  welcome: () => L("Boas-vindas", "Welcome"),
  guildFriends: () => L("Amigos neste servidor", "Friends in this server"),
};
function screenTitle(s) {
  switch (s.type) {
    case "person": return nameOf(s.userId, getHistory().find((r) => r.userId === s.userId) || {});
    case "vipPerson": return nameOf(s.userId, getVipList()[s.userId] || {});
    case "vipRoutine": return nameOf(s.userId, getVipList()[s.userId] || {});
    case "vipGallery": return nameOf(s.userId, getVipList()[s.userId] || {});
    case "vipNotes": return nameOf(s.userId, getVipList()[s.userId] || {});
    case "callPerson": return nameOf(s.userId);
    case "guildFriends": return (s.guildId && safe(() => GuildStore?.getGuild?.(s.guildId)?.name)) || NAMES.guildFriends();
    case "archives": return L("Mensagens antigas", "Old messages");
    case "archiveBlock": { const a = getArchives().find((x) => x.file === s.file); return a ? archivePeriod(a) : L("Arquivo", "Archive"); }
    case "settingsPage": return txt(settingsPages().find((p) => p.id === s.id)?.title) || NAMES.settings();
    default: return NAMES[s.type]?.() || "";
  }
}
function App({ initial, onClose }) {
  useBus(settingsBus);
  const [stack, setStack] = React.useState(() => { const st = initial?.length ? initial : [{ type: "home" }]; return st.length === 1 && st[0].type === "home" && shouldWelcome() ? [...st, { type: "welcome" }] : st; });
  const bodyRef = React.useRef(null);
  const appRef = React.useRef(null);

  React.useLayoutEffect(() => {
    const el = appRef.current;
    if (!el) return;
    const probe = document.createElement("div");
    probe.className = "dmtt-body";
    probe.style.cssText = "position:absolute;visibility:hidden;height:40px;width:80px;overflow-y:scroll;margin:0;animation:none";
    el.appendChild(probe);
    const sbw = probe.offsetWidth - probe.clientWidth;
    probe.remove();
    el.style.setProperty("--dmtt-sbw", `${Math.max(0, sbw)}px`);
    let p = el.parentElement;
    while (p && p !== document.body) {
      const oy = getComputedStyle(p).overflowY;
      if ((oy === "auto" || oy === "scroll") && p.scrollHeight >= p.clientHeight) break;
      p = p.parentElement;
    }
    if (!p || p === document.body) return;
    const prevOverflow = p.style.overflowY;
    p.style.overflowY = "hidden";
    p.scrollTop = 0;
    const fit = () => {
      const cs = getComputedStyle(p);
      const box = p.getBoundingClientRect();
      const top = el.getBoundingClientRect().top - box.top;
      const maxH = parseFloat(cs.maxHeight);
      const outer = Number.isFinite(maxH) ? Math.min(maxH, window.innerHeight * 0.8) : p.clientHeight;
      const avail = outer - top - (parseFloat(cs.paddingBottom) || 0) - 2;
      el.style.height = `${Math.max(320, Math.min(680, Math.floor(avail)))}px`;
    };
    let footer = null;
    let dialog = null;
    if (onClose) {
      dialog = el.closest('[role="dialog"]') || p.parentElement;
      footer = [...(dialog?.querySelectorAll('[class*="footer"]') || [])].find((f) => !el.contains(f)) || null;
      if (footer) { appCloseBtn = footer.querySelector("button"); footer.style.display = "none"; }
      const header = [...(dialog?.querySelectorAll('[class*="header"]') || [])].find((x) => !el.contains(x) && !x.contains(el) && !(x.textContent || "").trim());
      if (header) header.style.display = "none";
    }
    fit();
    if (dialog) {
      const d0 = dialog.getBoundingClientRect(), r0 = el.getBoundingClientRect();
      const hd = Math.round((r0.left - d0.left) - (d0.right - r0.right));
      if (Math.abs(hd) > 1 && Math.abs(hd) < 40) {
        const cs = getComputedStyle(el);
        if (hd > 0) el.style.marginRight = `${(parseFloat(cs.marginRight) || 0) + hd}px`;
        else el.style.marginLeft = `${(parseFloat(cs.marginLeft) || 0) - hd}px`;
      }
      el.style.marginTop = "0px";
      fit();
      const d = dialog.getBoundingClientRect(), r = el.getBoundingClientRect();
      const delta = Math.round((d.bottom - r.bottom) - (r.top - d.top));
      if (delta) { el.style.marginTop = `${delta}px`; fit(); }
    }
    window.addEventListener("resize", fit);
    return () => { window.removeEventListener("resize", fit); p.style.overflowY = prevOverflow; };
  }, []);
  const nav = React.useMemo(() => ({
    push: (s) => { setStack((st) => { const top = st[st.length - 1]; if (top && bodyRef.current) top._scroll = bodyRef.current.scrollTop; return [...st, s]; }); },
    pop: () => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st)),
    popToRoot: () => setStack((st) => st.slice(0, 1)),
  }), []);
  React.useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const want = stack[stack.length - 1]?._scroll || 0;
    el.scrollTop = want;
    if (want) requestAnimationFrame(() => { if (bodyRef.current === el) el.scrollTop = want; });
  }, [stack.length]);
  const top = stack[stack.length - 1];
  const prev = stack[stack.length - 2];
  return h(NavCtx.Provider, { value: { ...nav, stack } },
    h("div", { className: "dmtt-app", ref: appRef, onContextMenu: imageMenu },
      h("div", { className: "dmtt-navbar" },
        prev ? h("button", { className: "dmtt-back", onClick: nav.pop }, h(Icon, { d: ICON_BACK, size: 18 }), h("span", null, screenTitle(prev))) : h("span", { className: "dmtt-brand" }, h(SIcon, { d: LURK_ICON(), size: 15 }), "Lurk"),
        h("span", { className: "dmtt-navbar-spacer" }),
        top.type !== "settings" && top.type !== "settingsPage" ? h("button", { className: "dmtt-nav-icon", title: NAMES.settings(), onClick: () => nav.push({ type: "settings" }) }, h(SIcon, { d: SI.gear, size: 17 })) : null,
        onClose ? h("button", { className: "dmtt-close", title: L("Fechar", "Close"), "aria-label": L("Fechar", "Close"), onClick: onClose }, h(SIcon, { d: "M6 6l12 12M18 6L6 18", size: 17 })) : null),
      h("div", { className: "dmtt-body", ref: bodyRef, key: stack.length }, h(ScreenRouter, { s: top })),
      h(MediaViewer)));
}
function LargeTitle({ title, subtitle, right }) {
  return h("div", { className: "dmtt-largetitle" },
    h("div", null, h("h1", null, title), subtitle ? h("div", { className: "dmtt-largetitle-sub" }, subtitle) : null),
    right || null);
}
function ScreenRouter({ s }) {
  switch (s.type) {
    case "home": return h(HomeScreen);
    case "typing": return h(TypingScreen, { channelId: s.channelId });
    case "person": return h(PersonScreen, { userId: s.userId, channelId: s.channelId });
    case "mentions": return h(MentionsScreen, { initial: s.seg });
    case "contacts": return h(ContactsScreen, { initial: s.seg });
    case "snipe": return h(SnipeScreen, { channelId: s.channelId, tab: s.tab });
    case "friends": return h(FriendsScreen, { tab: s.tab });
    case "spamFilter": return h(SpamFilterScreen);
    case "spam": return h(SpamListScreen);
    case "vip": return h(VipScreen);
    case "vipPerson": return h(VipPersonScreen, { userId: s.userId });
    case "vipRoutine": return h(VipRoutineScreen, { userId: s.userId });
    case "vipGallery": return h(VipGalleryScreen, { userId: s.userId });
    case "vipNotes": return h(VipNotesScreen, { userId: s.userId });
    case "calls": return h(CallsScreen);
    case "callPerson": return h(CallPersonScreen, { userId: s.userId });
    case "settings": return h(SettingsScreen);
    case "settingsPage": return h(SettingsPageScreen, { id: s.id });
    case "archives": return h(ArchivesScreen);
    case "archiveBlock": return h(ArchiveBlockScreen, { file: s.file });
    case "week": return h(WeekScreen);
    case "alerts": return h(AlertsScreen);
    case "guildFriends": return s.guildId ? h(GuildFriendsList, { guildId: s.guildId }) : h(GuildFriendsScreen);
    case "welcome": return h(WelcomeScreen);
    case "changelog": return h(ChangelogScreen, { from: s.from });
    default: return null;
  }
}

function counts() {
  const today = startOfDay(Date.now());
  const hist = getHistory();
  const ments = loadMentions().events;
  const vips = Object.keys(getVipList());
  return {
    quitToday: new Set(hist.filter((r) => r.lastTypingAt >= today).map((r) => r.userId)).size,
    typingPeople: new Set(hist.map((r) => r.userId)).size,
    typingNew: unseenTyping(seenOf("typing")),
    ghostsToday: ments.filter((e) => e.at >= today && (e.type === "ghost" || e.type === "reply")).length,
    mentions: ments.length,
    mentionsNew: unseenMentionsAll(seenOf),
    vips: vips.length,
    vipOnline: vips.filter((id) => { const st = rawPresence(id)?.status; return st && st !== "offline"; }).length,
    vipInCall: vips.filter((id) => vipVoice.has(id)).length,
    vipDeletedToday: loadVip().messages.filter((m) => m.deletedAt && m.deletedAt >= today).length,
    contacts: getFirstContacts().length + getCanceledReqs().length,
    contactsNew: getSettings().friendsEnabled ? unseenGaveUp(seenOf) : 0,
    changes: vipChanges().length,
    changesNew: newChangesCount() + newProfileCount() + newVoiceCount(),
  };
}
const guildFriendCache = new Map();
const memberWaiters = new Set();
const friendIdList = () => relEntries().filter(([, t]) => t === REL_FRIEND).map(([id]) => id);
function onMembersChunk(a) {
  if (!memberWaiters.size) return;
  const chunks = Array.isArray(a?.chunks) ? a.chunks : [a];
  for (const c of chunks) {
    const gid = c?.guildId || c?.guild_id;
    if (!gid) continue;
    const found = (c.members || []).map((m) => m?.user?.id || m?.userId || m?.id).filter(Boolean);
    const missing = c.notFound || c.not_found || [];
    for (const w of memberWaiters) if (w.gid === gid) w.take(found, missing);
  }
}
function askMembers(gid, ids) {
  return new Promise((resolve) => {
    const want = new Set(ids), found = new Set(), missing = new Set();
    let done = false, t = null;
    const w = { gid, take: (f, m) => { for (const id of f) if (want.has(id)) found.add(id); for (const id of m) if (want.has(id)) missing.add(id); if (found.size + missing.size >= want.size) finish(false); } };
    const finish = (timeout) => { if (done) return; done = true; memberWaiters.delete(w); clearTimeout(t); resolve({ found, missing, timeout }); };
    t = setTimeout(() => finish(true), 8000);
    memberWaiters.add(w);
    const sock = safe(() => GatewayModule?.getSocket?.());
    if (!sock || typeof sock.send !== "function") return finish(true);
    try { sock.send(8, { guild_id: [gid], user_ids: ids, presences: false, nonce: `lurk${Date.now()}` }); } catch { finish(true); }
  });
}
async function findGuildAmong(gid, tab, people, force, onProgress) {
  const key = `${gid}:${tab}`;
  const cached = guildFriendCache.get(key);
  if (cached && !force && !cached.partial && Date.now() - cached.at < 10 * 60000) return cached;
  const isM = (id) => !!safe(() => GuildMemberStore?.isMember?.(gid, id));
  const members = new Set(people.filter(isM));
  const known = members.size;
  const unknown = people.filter((id) => !members.has(id));
  const batches = Math.ceil(unknown.length / 100);
  let partial = false, asked = 0, answered = 0;
  for (let i = 0; i < unknown.length; i += 100) {
    const batch = unknown.slice(i, i + 100);
    asked++;
    safe(() => onProgress?.(asked, batches));
    const r = await askMembers(gid, batch);
    if (!r.timeout) answered++;
    for (const id of r.found) members.add(id);
    for (const id of batch) if (isM(id)) members.add(id);
    if (r.timeout && batch.some((id) => !members.has(id) && !r.missing.has(id))) partial = true;
    if (i + 100 < unknown.length) await new Promise((res) => setTimeout(res, 1200));
  }
  const res = { at: Date.now(), ids: [...members], partial, total: people.length };
  guildFriendCache.set(key, res);
  diag[tab === "known" ? "guildKnown" : "guildFriends"] = { at: new Date().toISOString(), people: people.length, known, asked, answered, found: members.size, partial };
  saveDiag();
  return res;
}
const findGuildFriends = (gid, force, onProgress) => findGuildAmong(gid, "friends", friendIdList(), force, onProgress);
const CONTACT_TAGS = [
  ["request", () => L("Solicitação de mensagem", "Message request")],
  ["dm", () => L("Conversa no privado", "Direct message")],
  ["group", () => L("Grupo", "Group chat")],
  ["old", () => L("Conversa antiga", "Old conversation")],
  ["call", () => L("Call com você", "Call with you")],
  ["typed", () => L("Digitou e apagou", "Typed & quit")],
  ["mention", () => L("Te mencionou", "Mentioned you")],
  ["reaction", () => L("Reagiu a você", "Reacted to you")],
  ["exfriend", () => L("Era seu amigo", "Former friend")],
  ["blocked", () => L("Bloqueado", "Blocked")],
];
const CONTACT_TAG_CLASS = { request: "is-red", dm: "is-ct-blue", group: "is-ct-indigo", old: "is-ct-brown", call: "is-ct-green", typed: "is-purple", mention: "is-ct-teal", reaction: "is-nitro", exfriend: "is-ct-gray", blocked: "is-orange" };
const getContactBook = () => Data.load(k("contactBook")) || {};
function noteContactChannel(ch) {
  if (!ch || (ch.type !== 1 && ch.type !== 3) || ch.guild_id) return;
  const cid = ch.id;
  if (safe(() => SpamRequestStore?.isSpam?.(cid)) || ch.isSpam) return;
  const isReq = ch.type === 1 && !!(safe(() => MessageRequestStore?.isMessageRequest?.(cid)) || ch.isMessageRequest);
  const ids = (ch.recipients || ch.rawRecipients?.map((r) => r.id) || []).map((r) => (typeof r === "object" ? r?.id : r)).filter((id) => id && id !== myId());
  if (!ids.length) return;
  const book = getContactBook();
  let ch2 = false;
  for (const id of ids) {
    const e = book[id] || (book[id] = {});
    const kind = ch.type === 3 ? "group" : isReq ? "request" : "dm";
    if (!e[kind]) { e[kind] = Date.now(); ch2 = true; }
    if (kind === "dm" && e.request) { delete e.request; ch2 = true; }
  }
  if (!ch2) return;
  Data.save(k("contactBook"), book);
}
function scanContactChannels() {
  const ids = safe(() => PrivateChannelSortStore?.getPrivateChannelIds?.()) || Object.keys(safe(() => ChannelStore?.getMutablePrivateChannels?.()) || {});
  for (const cid of ids) safe(() => noteContactChannel(ChannelStore?.getChannel?.(cid)));
}
function knownPeople() {
  const map = new Map();
  const add = (id, tag) => { if (!id || !tag) return; (map.get(id) || map.set(id, new Set()).get(id)).add(tag); };
  const book = getContactBook();
  for (const [id, e] of Object.entries(book)) for (const [tag] of CONTACT_TAGS) if (e[tag]) add(id, tag);
  for (const id of knownContacts) if (!map.get(id)?.has("request")) add(id, "dm");
  for (const t of safe(() => callTotals()) || []) add(t.id, "call");
  for (const r of getHistory()) add(r.userId, "typed");
  for (const e of safe(() => loadMentions().events) || []) add(e.userId, e.type === "reaction" ? "reaction" : e.type === "ghost" || e.type === "reply" ? "mention" : null);
  for (const r of getRemovedFriends()) add(r.userId, "exfriend");
  for (const id of Object.keys(getVipList())) if (!map.has(id)) map.set(id, new Set());
  const rel = new Map(relEntries());
  for (const [id, t] of rel) if (t === 2) add(id, "blocked");
  const me = myId();
  for (const id of [...map.keys()]) {
    const t = rel.get(id);
    if (id === me || t === REL_FRIEND) map.delete(id);
  }
  return map;
}
async function readZipNames(file, want) {
  const size = file.size;
  const dv = async (a, b) => new DataView(await file.slice(a, b).arrayBuffer());
  const tailStart = Math.max(0, size - 65557);
  const tail = await dv(tailStart, size);
  let eocd = -1;
  for (let i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error("zip");
  let count = tail.getUint16(eocd + 10, true), cdSize = tail.getUint32(eocd + 12, true), cdOff = tail.getUint32(eocd + 16, true);
  if (cdOff === 0xffffffff || count === 0xffff) {
    const loc = eocd - 20;
    if (loc < 0 || tail.getUint32(loc, true) !== 0x07064b50) throw new Error("zip64");
    const z = Number(tail.getBigUint64(loc + 8, true));
    const zd = await dv(z, z + 56);
    count = Number(zd.getBigUint64(32, true)); cdSize = Number(zd.getBigUint64(40, true)); cdOff = Number(zd.getBigUint64(48, true));
  }
  const cd = await dv(cdOff, cdOff + cdSize);
  const dec = new TextDecoder();
  const out = [];
  for (let n = 0, p = 0; n < count && p + 46 <= cd.byteLength; n++) {
    if (cd.getUint32(p, true) !== 0x02014b50) break;
    const method = cd.getUint16(p + 10, true), nlen = cd.getUint16(p + 28, true), elen = cd.getUint16(p + 30, true), clen = cd.getUint16(p + 32, true);
    let csize = cd.getUint32(p + 20, true), usize = cd.getUint32(p + 24, true), lho = cd.getUint32(p + 42, true);
    const name = dec.decode(new Uint8Array(cd.buffer, cd.byteOffset + p + 46, nlen));
    let q = p + 46 + nlen;
    const qEnd = q + elen;
    while (q + 4 <= qEnd) {
      const hid = cd.getUint16(q, true), hl = cd.getUint16(q + 2, true);
      if (hid === 1) { let r = q + 4; if (usize === 0xffffffff) { usize = Number(cd.getBigUint64(r, true)); r += 8; } if (csize === 0xffffffff) { csize = Number(cd.getBigUint64(r, true)); r += 8; } if (lho === 0xffffffff) lho = Number(cd.getBigUint64(r, true)); }
      q += 4 + hl;
    }
    if (want(name)) out.push({ name, method, csize, lho });
    p += 46 + nlen + elen + clen;
  }
  const read = async (e) => {
    const lh = await dv(e.lho, e.lho + 30);
    const start = e.lho + 30 + lh.getUint16(26, true) + lh.getUint16(28, true);
    const blob = file.slice(start, start + e.csize);
    if (e.method === 0) return dec.decode(await blob.arrayBuffer());
    return dec.decode(await new Response(blob.stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
  };
  return { entries: out, read };
}
async function importDataPackage(file) {
  const { entries, read } = await readZipNames(file, (n) => /(^|\/)messages\/[^/]+\/channel\.json$/i.test(n));
  const book = getContactBook();
  const me = myId();
  let convs = 0;
  const people = new Set();
  for (const e of entries) {
    let ch = null;
    try { ch = JSON.parse(await read(e)); } catch { continue; }
    const t = ch?.type;
    const kind = t === 1 || t === "DM" ? "old" : t === 3 || t === "GROUP_DM" ? "group" : null;
    if (!kind) continue;
    const ids = (ch.recipients || []).map((r) => (typeof r === "object" ? r?.id : r)).filter((id) => id && id !== me);
    if (!ids.length) continue;
    convs++;
    for (const id of ids) { const b = book[id] || (book[id] = {}); if (!b[kind]) b[kind] = Date.now(); people.add(id); }
  }
  Data.save(k("contactBook"), book);
  Data.save(k("contactImport"), { at: Date.now(), convs, people: people.size, files: entries.length });
  for (const key of [...guildFriendCache.keys()]) if (key.endsWith(":known")) guildFriendCache.delete(key);
  diag.contactImport = { at: new Date().toISOString(), files: entries.length, convs, people: people.size };
  saveDiag();
  return { convs, people: people.size, files: entries.length };
}
function GuildIcon({ g, size = 30 }) {
  const label = g?.name || "?";
  const initials = label.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return g?.icon
    ? h("img", { className: "dmtt-gf-ico", style: { width: size, height: size }, src: `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.png?size=64`, alt: "" })
    : h("span", { className: "dmtt-gf-ico", style: { width: size, height: size } }, initials);
}
function GuildFriendsScreen() {
  const nav = useNav();
  const [q, setQ] = useNavState("gfQ", "");
  const guilds = Object.values(safe(() => GuildStore?.getGuilds?.()) || {}).filter((g) => g?.id).sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  const query = normalize(q.trim());
  const shown = query ? guilds.filter((g) => normalize(g.name).includes(query)) : guilds;
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.guildFriends(), subtitle: L("Escolha um servidor pra ver quais amigos estão nele", "Pick a server to see which friends are in it") }),
    h(Search, { value: q, onChange: setQ, placeholder: L("Buscar servidor", "Search server") }),
    shown.length
      ? h(Group, { footer: L("Também dá pra abrir pelo botão direito no servidor.", "You can also open it by right-clicking a server.") }, shown.map((g) => {
          const c = guildFriendCache.get(g.id);
          return h(NavRow, { key: g.id, avatar: h(GuildIcon, { g }), title: g.name, detail: c ? L(`${c.ids.length} ${plural(c.ids.length, "amigo", "amigos")}`, `${c.ids.length} ${plural(c.ids.length, "friend", "friends")}`) : null, onClick: () => nav.push({ type: "guildFriends", guildId: g.id }) });
        }))
      : h(Empty, { icon: "search", title: L("Nenhum servidor encontrado", "No server found") }, ""));
}
function PackageImportRow({ onDone }) {
  const ref = React.useRef(null);
  const [busy, setBusy] = React.useState(false);
  const [msg, setMsg] = React.useState(null);
  const last = Data.load(k("contactImport"));
  const pick = async (ev) => {
    const f = ev.target.files?.[0];
    ev.target.value = "";
    if (!f) return;
    setBusy(true); setMsg(null);
    try {
      const r = await importDataPackage(f);
      setMsg(r.convs ? L(`${r.people} ${plural(r.people, "pessoa", "pessoas")} de ${r.convs} ${plural(r.convs, "conversa", "conversas")} importadas.`, `${r.people} ${plural(r.people, "person", "people")} from ${r.convs} ${plural(r.convs, "conversation", "conversations")} imported.`) : L("Não achei conversas nesse arquivo. Confira se é o pacote de dados do Discord com \"Mensagens\" marcado.", "No conversations found in this file. Check it's the Discord data package with \"Messages\" selected."));
      safe(() => onDone?.());
    } catch (e) { Logger.error("import", e); setMsg(L("Não consegui ler esse arquivo. Use o .zip do pacote de dados do Discord, sem extrair.", "Couldn't read this file. Use the Discord data package .zip, without extracting it.")); }
    setBusy(false);
  };
  return h(Group, { footer: msg || L("No pacote de dados do Discord (Configurações › Dados e privacidade › Solicitar dados) estão todas as conversas em que você mandou mensagem, até as fechadas. O Lurk lê só quem estava em cada conversa, nunca as mensagens.", "The Discord data package (Settings › Data & Privacy › Request data) has every conversation you've sent a message in, even closed ones. Lurk only reads who was in each one, never the messages.") },
    h("input", { ref, type: "file", accept: ".zip", style: { display: "none" }, onChange: pick }),
    h("button", { className: "dmtt-row dmtt-row-action", disabled: busy, onClick: () => ref.current?.click() },
      h("span", { className: "dmtt-row-main" },
        h("span", { className: "dmtt-row-title" }, busy ? L("Importando…", "Importing…") : L("Importar conversas antigas", "Import old conversations")),
        last ? h("span", { className: "dmtt-row-sub" }, L(`Última importação: ${fmtDateOnly(last.at)} · ${last.people} pessoas`, `Last import: ${fmtDateOnly(last.at)} · ${last.people} people`)) : null)));
}
function GuildFriendsList({ guildId }) {
  useBus(friendsBus, vipBus);
  useTicker(60000);
  const [tab, setTab] = useNavState("gfTab", "friends");
  const [q, setQ] = useNavState("gfQ2", "");
  const [res, setRes] = React.useState(() => ({ friends: guildFriendCache.get(`${guildId}:friends`) || null, known: guildFriendCache.get(`${guildId}:known`) || null }));
  const [loading, setLoading] = React.useState({});
  const [prog, setProg] = React.useState(null);
  const tagsRef = React.useRef(null);
  const [tagSel, setTagSel] = useNavState("gfTags", []);
  const [tagOpen, setTagOpen] = useNavState("gfTagsOpen", false);
  const run = (which, force) => {
    setLoading((l) => ({ ...l, [which]: true }));
    let p;
    if (which === "known") { const map = knownPeople(); tagsRef.current = map; p = findGuildAmong(guildId, "known", [...map.keys()], force, (a, b) => setProg(b > 1 ? [a, b] : null)); }
    else p = findGuildFriends(guildId, force);
    p.then((r) => { setRes((x) => ({ ...x, [which]: r })); setLoading((l) => ({ ...l, [which]: false })); setProg(null); }, () => { setLoading((l) => ({ ...l, [which]: false })); setProg(null); });
  };
  React.useEffect(() => { if (tab === "friends") run(tab, false); }, [guildId, tab]);
  if (tab === "known" && !tagsRef.current) tagsRef.current = knownPeople();
  const st = res[tab];
  const busy = !!loading[tab];
  const g = safe(() => GuildStore?.getGuild?.(guildId));
  const statusOf = (id) => safe(() => PresenceStore?.getStatus?.(id)) || "offline";
  const rank = (s0) => (s0 === "online" ? 0 : s0 === "dnd" ? 1 : s0 === "idle" ? 2 : 3);
  const ids = (st?.ids || []).slice().sort((a, b) => rank(statusOf(a)) - rank(statusOf(b)) || nameOf(a).localeCompare(nameOf(b)));
  const query = normalize(q.trim());
  const isK = tab === "known";
  const tagsOf = (id) => tagsRef.current?.get(id);
  const tagCounts = isK ? CONTACT_TAGS.map(([t, label]) => [t, label, ids.filter((id) => tagsOf(id)?.has(t)).length]).filter(([, , c]) => c) : [];
  const activeTags = isK ? tagSel.filter((t) => tagCounts.some(([x]) => x === t)) : [];
  const byTag = activeTags.length ? ids.filter((id) => activeTags.some((t) => tagsOf(id)?.has(t))) : ids;
  const shown = query ? byTag.filter((id) => normalize(`${nameOf(id)} ${usernameOf(id) || ""} ${safe(() => GuildMemberStore?.getMember?.(guildId, id)?.nick) || ""}`).includes(query)) : byTag;
  const n = ids.length;
  const toggleTag = (t) => setTagSel(tagSel.includes(t) ? tagSel.filter((x) => x !== t) : [...tagSel, t]);
  const tagLabelOf = (t) => CONTACT_TAGS.find(([x]) => x === t)?.[1]();
  const sub = !st && !busy && tab === "known" ? L("Pessoas com quem você já teve contato", "People you've been in touch with")
    : !st && busy ? (isK ? L("Procurando seus conhecidos neste servidor…", "Looking for people you know in this server…") : L("Procurando seus amigos neste servidor…", "Looking for your friends in this server…"))
    : isK ? L(`${n} de ${st?.total ?? 0} conhecidos estão aqui`, `${n} of ${st?.total ?? 0} people you know are here`)
    : L(`${n} de ${st?.total ?? 0} amigos estão aqui`, `${n} of ${st?.total ?? 0} friends are here`);
  const count = (x) => (res[x] ? res[x].ids.length : null);
  return h(React.Fragment, null,
    h(LargeTitle, { title: g?.name || NAMES.guildFriends(), subtitle: sub, right: h(GuildIcon, { g, size: 40 }) }),
    h(Segmented, { value: tab, onChange: setTab, options: [["friends", L("Amigos", "Friends"), count("friends")], ["known", L("Conhecidos", "People you know"), count("known")]] }),
    ids.length > 8 ? h(Search, { value: q, onChange: setQ, placeholder: isK ? L("Buscar pessoa", "Search person") : L("Buscar amigo", "Search friend") }) : null,
    isK && tagCounts.length ? h(Group, null,
      h("button", { className: "dmtt-row", "aria-expanded": !!tagOpen, onClick: () => setTagOpen(!tagOpen) },
        h("span", { className: "dmtt-row-main" },
          h("span", { className: "dmtt-row-title" }, L("Filtrar por etiqueta", "Filter by tag")),
          h("span", { className: "dmtt-row-sub" }, activeTags.length ? activeTags.map(tagLabelOf).join(", ") : L("Mostrando todas", "Showing all"))),
        h("span", { className: `dmtt-chev dmtt-gf-chev ${tagOpen ? "is-open" : ""}` }, h(Icon, { d: ICON_CHEVRON, size: 14 }))),
      tagOpen ? tagCounts.map(([t, label, c]) => h("button", { key: t, className: "dmtt-row", role: "checkbox", "aria-checked": activeTags.includes(t), onClick: () => toggleTag(t) },
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, h("span", { className: `dmtt-tag ${CONTACT_TAG_CLASS[t] || ""}` }, label()))),
        h("span", { className: "dmtt-row-detail" }, c),
        h("span", { className: `dmtt-check ${activeTags.includes(t) ? "is-on" : ""}` }, activeTags.includes(t) ? "✓" : ""))) : null,
      tagOpen && activeTags.length ? h("button", { className: "dmtt-row dmtt-row-action", onClick: () => setTagSel([]) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Limpar filtro", "Clear filter")))) : null) : null,
    isK && !st && !busy ? h(React.Fragment, null,
      h(Empty, { icon: "group", title: L("Procurar conhecidos aqui?", "Look for people you know here?") }, L("O Lurk vai ver quais pessoas com quem você já teve contato estão neste servidor. Só acontece quando você pedir.", "Lurk will check which people you've been in touch with are in this server. It only happens when you ask.")),
      h(Group, null, h("button", { className: "dmtt-row dmtt-row-action", onClick: () => run("known", false) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Procurar conhecidos", "Look for people you know"))))))
    : !st && busy ? h(Empty, { icon: "group", title: L("Procurando…", "Looking…") }, prog ? L(`Parte ${prog[0]} de ${prog[1]}`, `Part ${prog[0]} of ${prog[1]}`) : L("Isso leva poucos segundos.", "This takes a few seconds."))
      : !ids.length ? h(Empty, { icon: "group", title: isK ? L("Nenhum conhecido aqui", "Nobody you know here") : L("Nenhum amigo aqui", "No friends here") }, isK ? L("Ninguém com quem você já teve contato está neste servidor.", "Nobody you've been in touch with is in this server.") : L("Nenhum amigo seu está neste servidor.", "None of your friends are in this server."))
      : !shown.length && activeTags.length ? h(Empty, { icon: "group", title: L("Ninguém com essas etiquetas", "Nobody with these tags") }, L("Desmarque alguma etiqueta pra ver mais pessoas.", "Uncheck a tag to see more people."))
      : h(Group, { footer: st?.partial ? L("O Discord não respondeu a tempo sobre algumas pessoas, então pode faltar alguém. Tente procurar de novo.", "Discord didn't answer in time about some people, so someone may be missing. Try looking again.") : null },
          shown.map((id) => {
            const m = safe(() => GuildMemberStore?.getMember?.(guildId, id));
            const joined = tsOf(m?.joinedAt);
            const nm = nameOf(id);
            const tags = isK ? CONTACT_TAGS.filter(([t]) => tagsOf(id)?.has(t)) : [];
            return h("button", { key: id, className: "dmtt-row", onClick: () => openProfile(id) },
              h(Avatar, { userId: id, size: 36, status: statusOf(id) }),
              h("span", { className: "dmtt-row-main" },
                h("span", { className: "dmtt-row-title" }, nm, isVip(id) ? h("span", { style: { marginLeft: 6 } }, h(VipBadge, null)) : null),
                h("span", { className: "dmtt-row-sub" }, joinNodes([usernameOf(id) ? `@${usernameOf(id)}` : null, m?.nick && m.nick !== nm ? L(`apelido: ${m.nick}`, `nickname: ${m.nick}`) : null, joined ? L(`no servidor desde ${fmtDateOnly(joined)}`, `in the server since ${fmtDateOnly(joined)}`) : null].filter(Boolean))),
                tags.length ? h("span", { className: "dmtt-ctags" }, tags.map(([t, label]) => h("span", { key: t, className: `dmtt-tag ${CONTACT_TAG_CLASS[t] || ""}` }, label()))) : null),
              h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })));
          })),
    st ? h(Group, null, h("button", { className: "dmtt-row dmtt-row-action", disabled: busy, onClick: () => run(tab, true) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, busy ? (prog ? L(`Procurando… ${prog[0]} de ${prog[1]}`, `Looking… ${prog[0]} of ${prog[1]}`) : L("Procurando…", "Looking…")) : L("Procurar de novo", "Look again"))))) : null,
    isK ? h(PackageImportRow, { onDone: () => { tagsRef.current = null; run("known", true); } }) : null);
}
function shouldWelcome() {
  if (Data.load("welcomed")) return false;
  const used = Object.keys(getVipList()).length || getHistory().length || safe(() => loadMentions().events.length);
  if (used) { Data.save("welcomed", Date.now()); return false; }
  return true;
}
function WelcomeScreen() {
  useBus(settingsBus);
  const nav = useNav();
  React.useEffect(() => { Data.save("welcomed", Date.now()); }, []);
  const done = (to) => { nav.pop(); if (to) setTimeout(() => nav.push(to), 0); };
  const item = (icon, color, title, text) => h("div", { className: "dmtt-row dmtt-welcome-row" },
    h(IconTile, { name: icon, color, size: 30 }),
    h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, title), h("span", { className: "dmtt-row-sub" }, text)));
  return h(React.Fragment, null,
    h(LargeTitle, { title: L("Bem-vindo ao Lurk", "Welcome to Lurk"), subtitle: L("O que ele já está fazendo e o que vale ligar primeiro", "What it's already doing and what's worth turning on first") }),
    h(Group, { header: L("Já está funcionando", "Already working") },
      item("keyboard", "#0a84ff", NAMES.typing(), L("Quem começa a digitar pra você no privado e desiste aparece aqui, com a foto na barra de servidores na hora.", "People who start typing to you in DMs and give up show up here, with their avatar in the server bar right away.")),
      item("at", "#ff9f0a", NAMES.mentions(), L("Ghost pings, respostas apagadas e reações retiradas das suas mensagens.", "Ghost pings, deleted replies and reactions removed from your messages."))),
    h(Group, { header: L("Vale configurar", "Worth setting up") },
      item("star", "#ffcc00", NAMES.vip(), L("Adicione quem você quer acompanhar de perto: status, visto invisível, calls, mensagens apagadas e editadas, reações e rotina.", "Add the people you want to follow closely: status, seen invisible, calls, deleted and edited messages, reactions and routine.")),
      h(SettingRow, { item: { ...sw("friendsEnabled", L("Ligar Solicitações", "Turn on Requests"), L("Pedidos de amizade recebidos e enviados, quem te removeu e quem desistiu.", "Friend requests received and sent, who removed you and who gave up.")), after: (v) => { if (v) { safe(() => initFriends()); safe(() => initPendingReqs()); safe(() => initOutgoingReqs()); } syncDOM(); } } })),
    h(Group, { footer: L("Tudo fica guardado só no seu computador. Dá pra rever cada opção depois em Ajustes.", "Everything stays on your computer only. You can review every option later in Settings.") },
      h("button", { className: "dmtt-row dmtt-row-action", onClick: () => done({ type: "vip" }) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Adicionar meu primeiro VIP", "Add my first VIP")))),
      h("button", { className: "dmtt-row dmtt-row-action", onClick: () => done(null) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Começar a usar", "Start using Lurk"))))));
}
function weekStats() {
  const since = Date.now() - 7 * DAY;
  const d = loadVip();
  const vips = Object.keys(getVipList());
  const top = (map, n = 3) => [...map.entries()].filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, n);
  const typed = new Map();
  for (const r of getHistory()) { const n = attemptsOf(r).filter((a) => (a.lastTypingAt || a.startedAt) >= since).length; if (n) typed.set(r.userId, (typed.get(r.userId) || 0) + n); }
  const online = new Map(vips.map((id) => [id, onlineMs(id, d.events, since)]));
  const deleted = new Map();
  const edited = new Map();
  for (const m of d.messages) {
    if (!isVip(m.userId)) continue;
    if (m.deletedAt >= since) deleted.set(m.userId, (deleted.get(m.userId) || 0) + 1);
    const ne = (m.edits || []).filter((e) => e.at >= since).length;
    if (ne) edited.set(m.userId, (edited.get(m.userId) || 0) + ne);
  }
  const inCall = new Map();
  for (const v of d.voice || []) if (isVip(v.userId) && v.leftAt >= since) inCall.set(v.userId, (inCall.get(v.userId) || 0) + (v.leftAt - Math.max(v.joinedAt, since)));
  for (const [id, v] of vipVoice) inCall.set(id, (inCall.get(id) || 0) + (Date.now() - Math.max(v.joinedAt, since)));
  const invisible = new Map();
  for (const e of d.events) if (e.type === "invisible" && e.at >= since && isVip(e.userId)) invisible.set(e.userId, (invisible.get(e.userId) || 0) + 1);
  const mentions = safe(() => loadMentions().events.filter((e) => (e.at || 0) >= since)) || [];
  const reactRemoved = getVipReactions().filter((r) => r.removedAt >= since && isVip(r.userId)).length;
  const sum = (map) => [...map.values()].reduce((a, b) => a + b, 0);
  return {
    typed: top(typed), typedTotal: sum(typed), online: top(online), deleted: top(deleted), deletedTotal: sum(deleted), editedTotal: sum(edited),
    inCall: top(inCall), invisible: top(invisible), reactRemoved,
    ghosts: mentions.filter((e) => e.type === "ghost").length, replies: mentions.filter((e) => e.type === "reply").length, keywords: mentions.filter((e) => e.type === "keyword").length,
    reqCanceled: getCanceledReqs().filter((r) => (r.canceledAt || 0) >= since).length, reqDeclined: getDeclinedSent().filter((r) => (r.declinedAt || r.noticedAt || 0) >= since).length,
    removedMe: getSettings().friendsEnabled ? getRemovedFriends().filter((r) => r.at >= since).length : 0,
  };
}
function WeekScreen() {
  useBus(vipBus, historyBus, mentionBus, reqBus);
  const nav = useNav();
  const w = weekStats();
  const from = new Date(Date.now() - 7 * DAY).toLocaleDateString(dateLocale(), { day: "numeric", month: "long" });
  const rank = (title, list, fmt, onOpen, empty) => h(Group, { header: title },
    list.length ? list.map(([id, v], i) => h("button", { key: id, className: "dmtt-row", onClick: () => onOpen(id) },
      h("span", { className: "dmtt-rank" }, i + 1),
      h(Avatar, { userId: id, size: 30 }),
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, nameOf(id, getVipList()[id] || getHistory().find((r) => r.userId === id) || {}))),
      h("span", { className: "dmtt-row-detail" }, fmt(v)),
      h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 }))))
      : h("div", { className: "dmtt-row" }, h("span", { className: "dmtt-row-sub" }, empty)));
  const vip = (id) => nav.push({ type: "vipPerson", userId: id });
  const hasVips = Object.keys(getVipList()).length > 0;
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.week(), subtitle: L(`De ${from} até hoje`, `From ${from} to today`) }),
    h(Stats, { items: [[w.typedTotal, L("digitou e apagou", "typed & quit")], [w.deletedTotal, L("VIP apagadas", "VIP deleted")], [w.editedTotal, L("VIP editadas", "VIP edited")], [w.ghosts, "ghost pings"]] }),
    rank(L("Quem mais digitou e apagou", "Most typed & quit"), w.typed, (v) => L(`${v}×`, `${v}×`), (id) => nav.push({ type: "person", userId: id }), L("Ninguém digitou e apagou nesta semana.", "No one typed & quit this week.")),
    hasVips ? rank(L("VIPs com mais tempo online", "VIPs online the longest"), w.online, (v) => fmtDur(v), vip, L("Nenhum VIP ficou online nesta semana.", "No VIP was online this week.")) : null,
    hasVips ? rank(L("VIPs com mais tempo em call", "VIPs in calls the longest"), w.inCall, (v) => fmtDur(v), vip, L("Nenhuma call de VIP nesta semana.", "No VIP calls this week.")) : null,
    hasVips ? rank(L("VIPs que mais apagaram mensagens", "VIPs who deleted the most"), w.deleted, (v) => String(v), vip, L("Nenhuma mensagem VIP apagada nesta semana.", "No VIP messages deleted this week.")) : null,
    hasVips && w.invisible.length ? rank(L("VIPs mais vistos invisíveis", "VIPs seen invisible the most"), w.invisible, (v) => L(`${v}×`, `${v}×`), vip, "") : null,
    h(Group, { header: L("Outros números", "Other numbers") },
      [[L("Respostas apagadas", "Deleted replies"), w.replies], [L("Palavras-chave", "Keywords"), w.keywords], [L("Reações retiradas por VIPs", "Reactions removed by VIPs"), w.reactRemoved], [L("Pedidos cancelados", "Canceled requests"), w.reqCanceled], [L("Pedidos recusados", "Declined requests"), w.reqDeclined], [L("Te removeram", "Removed you"), w.removedMe]]
        .map(([label, v]) => h("div", { key: label, className: "dmtt-row" }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, label)), h("span", { className: "dmtt-row-detail" }, String(v))))));
}
function HomeSearch({ query, raw }) {
  const nav = useNav();
  const has = (...parts) => normalize(parts.filter(Boolean).join(" ")).includes(query);
  const person = (id, x) => has(nameOf(id, x || {}), usernameOf(id), x?.username, id);
  const groups = [];
  const add = (title, rows, more) => { if (rows.length) groups.push({ title, rows: rows.slice(0, 4), total: rows.length, more }); };
  const row = (key, userId, x, title, sub, onClick) => ({ key, userId, x, title, sub, onClick });
  const list = getVipList();
  add(NAMES.vip(), Object.keys(list).filter((id) => person(id, list[id])).map((id) => row(id, id, list[id], nameOf(id, list[id]), usernameOf(id) ? `@${usernameOf(id)}` : null, () => nav.push({ type: "vipPerson", userId: id }))), { type: "vip" });
  const typedBy = new Map();
  for (const r of getHistory()) if (person(r.userId, r)) typedBy.set(r.userId, (typedBy.get(r.userId) || 0) + attemptsOf(r).length);
  add(NAMES.typing(), [...typedBy.entries()].map(([id, n]) => row(id, id, getHistory().find((r) => r.userId === id), nameOf(id, getHistory().find((r) => r.userId === id) || {}), attemptsText(n), () => nav.push({ type: "person", userId: id }))), { type: "typing" });
  const msgs = loadVip().messages.filter((m) => isVip(m.userId) && msgHaystack(m).includes(query));
  add(L("Mensagens dos VIPs", "VIP messages"), msgs.map((m) => row(m.id, m.userId, list[m.userId], nameOf(m.userId, list[m.userId] || {}), String((m.edits?.length ? m.edits[m.edits.length - 1].content : m.content) || "").slice(0, 80) || NO_TEXT(), () => nav.push({ type: "snipe", tab: "messages", _feedQ: raw }))), { type: "snipe", tab: "messages", _feedQ: raw });
  const ments = (safe(() => loadMentions().events) || []).filter((e) => has(nameOf(e.userId, e), e.username, e.content, e.keyword, e.guildName, e.channelName));
  add(NAMES.mentions(), ments.map((e) => row(e.id, e.userId, e, nameOf(e.userId, e), String(e.content || e.keyword || "").slice(0, 80) || placeLabel(e), () => nav.push({ type: "mentions", _q: raw }))), { type: "mentions", _q: raw });
  const gave = [...getFirstContacts().map((e) => ({ ...e, seg: "first", t: L("Digitou pela 1ª vez", "First-time typer") })), ...getCanceledReqs().map((e) => ({ ...e, seg: "requests", t: L("Cancelou o pedido", "Canceled their request") })), ...getDeclinedSent().map((e) => ({ ...e, seg: "declined", t: L("Recusou seu pedido", "Declined your request") }))].filter((e) => person(e.userId, e));
  add(NAMES.contacts(), gave.map((e, i) => row(`${e.userId}${e.seg}${i}`, e.userId, e, nameOf(e.userId, e), e.t, () => nav.push({ type: "contacts", seg: e.seg }))), null);
  const calls = callTotals().filter((t) => has(t.name, t.username, nameOf(t.id)));
  add(NAMES.calls(), calls.map((t) => row(t.id, t.id, t, t.name || nameOf(t.id), L(`${fmtDur(t.ms)} em call com você`, `${fmtDur(t.ms)} in calls with you`), () => nav.push({ type: "callPerson", userId: t.id }))), { type: "calls" });
  if (getSettings().friendsEnabled) {
    const reqs = [...friendRequests().map((r) => ({ r, tab: "requests", t: L("Pedido recebido", "Request received") })), ...sentRequests().map((r) => ({ r, tab: "sent", t: L("Pedido enviado", "Request sent") }))].filter(({ r }) => has(r.name, r.username));
    add(NAMES.friends(), reqs.map(({ r, tab, t }) => row(`${r.id}${tab}`, r.id, r, r.name, t, () => nav.push({ type: "friends", tab, _q: raw }))), null);
  }
  if (!groups.length) return h(Empty, { icon: "search", title: L("Nada encontrado", "Nothing found") }, L(`Nenhuma pessoa ou texto com "${raw}" no Lurk.`, `No person or text matching "${raw}" in Lurk.`));
  return h(React.Fragment, null, groups.map((g) => h(Group, { key: g.title, header: `${g.title} · ${g.total}` },
    g.rows.map((r) => h("button", { key: r.key, className: "dmtt-row", onClick: r.onClick },
      h(Avatar, { userId: r.userId, url: r.x?.avatarURL, size: 30 }),
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, r.title), r.sub ? h("span", { className: "dmtt-row-sub" }, r.sub) : null),
      h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })))),
    g.total > g.rows.length && g.more ? h("button", { className: "dmtt-row dmtt-row-action", onClick: () => nav.push(g.more) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L(`Ver todos (${g.total})`, `See all (${g.total})`)))) : null)));
}
function HomeScreen() {
  useBus(historyBus, vipBus, mentionBus, reqBus, callBus, snipeBus, seenBus, profileBus);
  useTicker(60000);
  const nav = useNav();
  const [q, setQ] = useNavState("homeQ", "");
  const query = normalize(q.trim());
  const c = counts();
  const top = callTotals()[0];
  const tiles = [
    [c.quitToday, L(`${plural(c.quitToday, "digitou e apagou", "digitaram e apagaram")} hoje`, "typed & quit today"), "#0a84ff", { type: "typing" }],
    [c.ghostsToday, L(`${plural(c.ghostsToday, "ghost ping", "ghost pings")} hoje`, `${plural(c.ghostsToday, "ghost ping", "ghost pings")} today`), "#ff9f0a", { type: "mentions" }],
    [c.vips ? `${c.vipOnline}/${c.vips}` : 0, c.vips ? (c.vipInCall ? L(`VIP online agora · ${c.vipInCall} em call`, `VIPs online now · ${c.vipInCall} in a call`) : L("VIP online agora", "VIPs online now")) : L("VIPs na sua lista", "VIPs on your list"), "#ffd60a", { type: "vip" }],
    [c.vipDeletedToday, L(`${plural(c.vipDeletedToday, "mensagem VIP apagada", "mensagens VIP apagadas")} hoje`, `${plural(c.vipDeletedToday, "VIP message deleted", "VIP messages deleted")} today`), "#ff453a", { type: "snipe", tab: "messages", _kind: "deleted", _where: "all" }],
  ];
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.home(), subtitle: new Date().toLocaleDateString(dateLocale(), { weekday: "long", day: "numeric", month: "long" }) }),
    h(Search, { value: q, onChange: setQ, placeholder: L("Buscar pessoa ou texto em todo o Lurk", "Search a person or text across Lurk") }),
    query ? h(HomeSearch, { query, raw: q.trim() }) : h(React.Fragment, null,
    h("div", { className: "dmtt-tiles" }, tiles.map(([v, l, color, to]) => h("button", { key: l, className: "dmtt-tile-card", onClick: () => nav.push(to) },
      h("span", { className: "dmtt-tile-dot", style: { background: color } }),
      h("b", null, v), h("span", null, l)))),
    h(Group, { header: L("Atividade", "Activity") },
      h(NavRow, { icon: "keyboard", color: "#0a84ff", title: NAMES.typing(), subtitle: L("Quem digitou pra você e não enviou", "Who typed to you and didn't send"), badge: c.typingNew, onClick: () => nav.push({ type: "typing" }) }),
      h(NavRow, { icon: "at", color: "#ff9f0a", title: NAMES.mentions(), subtitle: L("Ghost pings, respostas apagadas, palavras-chave e reações", "Ghost pings, deleted replies, keywords and reactions"), badge: c.mentionsNew, onClick: () => nav.push({ type: "mentions" }) }),
      h(NavRow, { icon: "personBell", color: "#34c759", title: NAMES.friends(), subtitle: getSettings().friendsEnabled ? L("Pedidos de amizade, quem te removeu e quem desistiu", "Friend requests, who removed you and who gave up") : L("Desligado", "Off"), badge: safe(() => newFriendsCount()) || 0, onClick: () => nav.push({ type: "friends" }) }),
      h(NavRow, { icon: "clock", color: "#ff453a", title: NAMES.snipe(), subtitle: L("Mensagens apagadas e editadas, status e tempo online dos VIPs", "VIPs' deleted & edited messages, status and time online"), badge: c.changesNew, onClick: () => nav.push({ type: "snipe", channelId: SelectedChannelStore?.getChannelId?.() || null }) })),
    h(Group, { header: L("Pessoas", "People") },
      h(NavRow, { icon: "star", color: "#ffcc00", title: NAMES.vip(), subtitle: c.vips ? L(`${c.vipOnline} de ${c.vips} online${c.vipInCall ? ` · ${c.vipInCall} em call` : ""}`, `${c.vipOnline} of ${c.vips} online${c.vipInCall ? ` · ${c.vipInCall} in a call` : ""}`) : L("Acompanhe pessoas específicas", "Keep an eye on specific people"), onClick: () => nav.push({ type: "vip" }) }),
      h(NavRow, { icon: "group", color: "#30b0c7", title: NAMES.guildFriends(), subtitle: L("Quais amigos estão em cada servidor", "Which friends are in each server"), onClick: () => nav.push({ type: "guildFriends" }) }),
      h(NavRow, { icon: "headset", color: "#bf5af2", title: NAMES.calls(), subtitle: myCall.sess ? L(`Em call agora · ${placeLabel(myCall.sess)}`, `In a call now · ${placeLabel(myCall.sess)}`) : top ? L(`Mais tempo com ${top.name} (${fmtDur(top.ms)})`, `Most time with ${top.name} (${fmtDur(top.ms)})`) : L("Com quem você mais fica em call", "Who you spend the most time with in calls"), onClick: () => nav.push({ type: "calls" }) })),
    h(Group, null,
      h(NavRow, { icon: "bell", color: "#ff375f", title: NAMES.alerts(), subtitle: (() => { const a = getAlerts()[0]; return a ? L(`Último ${fmtAgo(a.at)}: ${a.title}`, `Last ${fmtAgo(a.at)}: ${a.title}`) : L("O que fez o Lurk tocar ou avisar", "What made Lurk beep or alert"); })(), onClick: () => nav.push({ type: "alerts" }) }),
      h(NavRow, { icon: "routine", color: "#5e5ce6", title: NAMES.week(), subtitle: L("O que aconteceu nos últimos 7 dias", "What happened in the last 7 days"), onClick: () => nav.push({ type: "week" }) }),
      h(NavRow, { icon: "gear", color: "#8e8e93", title: NAMES.settings(), onClick: () => nav.push({ type: "settings" }) })),
    h("div", { className: "dmtt-version" }, `Lurk ${VERSION}`)));
}

const attemptsText = (n) => L(`${n} ${plural(n, "tentativa", "tentativas")}`, `${n} ${plural(n, "attempt", "attempts")}`);
function PersonRow({ rows, onOpen }) {
  const latest = rows[0];
  const uname = usernameOf(latest.userId, latest);
  const tries = attemptsOf(latest).length;
  const sub = joinNodes([
    L(`Digitou ${fmtRangeShort(recordRange(latest))}`, `Typed ${fmtRangeShort(recordRange(latest))}`),
    tries > 1 ? attemptsText(tries) : null,
    latest.status === "sent_later" ? L("enviou depois", "sent later") : null,
    latest.isFriend === false ? L("não é amigo", "not a friend") : null,
    whereOf(latest),
    isVip(latest.userId) ? "VIP" : null,
  ]);
  return h("button", { className: "dmtt-row", onClick: onOpen },
    h(Avatar, { userId: latest.userId, url: latest.avatarURL, status: currentStatus(latest.userId, isFriendOf(latest.userId)) }),
    h("span", { className: "dmtt-row-main" },
      h("span", { className: "dmtt-row-title" }, displayName(latest), uname ? h("span", { className: "dmtt-row-user" }, ` @${uname}`) : null),
      h("span", { className: "dmtt-row-sub" }, sub)),
    h("span", { className: "dmtt-row-side" },
      h("span", { className: "dmtt-row-time", title: fmtDate(latest.lastTypingAt) }, relTime(latest.lastTypingAt)),
      rows.length > 1 ? h("span", { className: "dmtt-countpill", title: L(`${rows.length} vezes`, `${rows.length} times`) }, `${rows.length}×`) : null),
    h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })));
}
function SessionRow({ r, showWhere }) {
  const [open, setOpen] = React.useState(false);
  const at = attemptsOf(r);
  const status = effectiveStatus(at[0]?.presence, r.isFriend);
  const statusEnd = effectiveStatus(at[at.length - 1]?.presenceEnd, r.isFriend);
  const statusText = status ? (statusEnd && statusEnd !== status ? `${STATUS_PT[status]} → ${STATUS_PT[statusEnd]}` : STATUS_PT[status]) : null;
  const devices = [...new Set(at.flatMap((a) => [...(a.presence?.devices || []), ...(a.presenceEnd?.devices || [])]))];
  const multi = at.length > 1;
  return h("div", { className: `dmtt-cell ${open ? "is-open" : ""}` },
    h("div", { className: "dmtt-row", onClick: multi ? () => setOpen(!open) : undefined, style: { cursor: multi ? "pointer" : "default" } },
      h("span", { className: `dmtt-tl-dot ${status ? `dmtt-dot-${status}` : ""}` }),
      h("span", { className: "dmtt-row-main" },
        h("span", { className: "dmtt-row-title dmtt-num" }, multi || r.lastTypingAt - r.startedAt >= 1000 ? `${fmtTime(r.startedAt)} – ${fmtTime(r.lastTypingAt)}` : fmtTime(r.startedAt)),
        h("span", { className: "dmtt-row-sub" }, joinNodes([
          fmtRangeShort(recordRange(r)),
          multi ? attemptsText(at.length) : null,
          statusText ? h(StatusWithDevices, { text: statusText, devices }) : null,
          showWhere ? whereOf(r) : null]))),
      r.status === "sent_later" ? h("span", { className: "dmtt-ok", title: L(`Enviou às ${fmtTime(r.sentLaterAt)}`, `Sent at ${fmtTime(r.sentLaterAt)}`) }, h(Icon, { d: ICON_CHECK, size: 12 }), ` ${fmtHM(r.sentLaterAt)}`) : null,
      h("button", { className: "dmtt-del", title: L("Excluir", "Delete"), onClick: (e) => { e.stopPropagation(); deleteRecords((x) => x.id === r.id); } }, h(Icon, { d: ICON_X, size: 12 })),
      multi ? h("span", { className: "dmtt-chev dmtt-chev-rot" }, h(Icon, { d: ICON_CHEVRON, size: 14 })) : null),
    open ? h("div", { className: "dmtt-sub" }, at.map((a, i) => {
      const st = effectiveStatus(a.presence, r.isFriend);
      return h("div", { key: i, className: "dmtt-subrow" },
        h("span", { className: "dmtt-subrow-n" }, L(`${i + 1}ª`, `#${i + 1}`)),
        h("span", { className: "dmtt-num" }, fmtTime(a.startedAt)),
        h("span", { className: "dmtt-muted" }, fmtRangeShort(attemptRange(a))),
        st ? h("span", { className: "dmtt-muted" }, h(StatusWithDevices, { text: STATUS_PT[st], devices: a.presence?.devices })) : null);
    })) : null);
}
function TypingScreen({ channelId }) {
  useBus(historyBus, vipBus);
  const nav = useNav();
  useTabSeen({ main: { keys: channelId ? [] : ["typing"] } }, "main");
  const typingSnap = seenSnap("typing");
  const [q, setQ] = useNavState("q", "");
  const [seg, setSeg] = useNavState("seg", "all");
  const [limit, setLimit] = React.useState(40);
  const base = getHistory().filter((r) => !channelId || r.channelId === channelId);
  const tests = {
    all: () => true, nonfriends: (r) => r.isFriend === false, invisible: recordInvisible,
    groups: (r) => r.channelType === "group", guilds: (r) => r.channelType === "guild", sent: (r) => r.status === "sent_later",
  };
  const countPeople = (fn) => new Set(base.filter(fn).map((r) => r.userId)).size;
  let rows = base.filter(tests[seg]);
  if (q.trim()) { const s = q.trim().toLowerCase(); rows = rows.filter((r) => [displayName(r), r.username, r.globalName, r.groupName, r.guildName, r.channelName, r.userId].some((v) => v && String(v).toLowerCase().includes(s))); }
  rows = rows.slice().sort((a, b) => b.lastTypingAt - a.lastTypingAt);
  const people = [];
  const map = new Map();
  for (const r of rows) { if (!map.has(r.userId)) { const g = []; map.set(r.userId, g); people.push(g); } map.get(r.userId).push(r); }
  const segs = [["all", L("Todos", "All")], ["nonfriends", L("Não amigos", "Not friends")], ["invisible", L("Invisíveis", "Invisible")]];
  if (base.some(tests.groups)) segs.push(["groups", L("Grupos", "Groups")]);
  if (base.some(tests.guilds)) segs.push(["guilds", L("Servidores", "Servers")]);
  segs.push(["sent", L("Enviaram depois", "Sent later")]);
  const stamp = new Date().toISOString().slice(0, 10);
  return h(React.Fragment, null,
    h(LargeTitle, { title: channelId ? L("Digitou e apagou no grupo", "Typed & quit in group") : NAMES.typing(), subtitle: L(`${people.length} ${plural(people.length, "pessoa", "pessoas")} · mais recentes primeiro`, `${people.length} ${plural(people.length, "person", "people")} · most recent first`) }),
    h(Search, { value: q, onChange: setQ, placeholder: L("Buscar por nome, @ ou servidor", "Search by name, @ or server") }),
    h(Chips, { label: L("Filtrar", "Filter"), value: seg, onChange: (v) => { setSeg(v); setLimit(40); }, options: segs.map(([v, l]) => [v, l, v === "all" ? null : countPeople(tests[v])]) }),
    people.length
      ? h(Group, null, people.slice(0, limit).map((g) => h(Flash, { key: g[0].userId, isNew: g[0].lastTypingAt > typingSnap }, h(PersonRow, { rows: g, onOpen: () => nav.push({ type: "person", userId: g[0].userId, channelId }) }))))
      : h(Empty, { icon: "keyboard", title: base.length ? L("Nada com esse filtro", "Nothing matches this filter") : L("Ninguém desistiu ainda", "No one has quit yet") }, base.length ? null : L("Quando alguém digitar pra você e não enviar, aparece aqui.", "When someone types to you and doesn't send, it shows up here.")),
    people.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 40) }, L("Mostrar mais", "Show more")) : null,
    base.length ? h(Group, null,
      h(NavRow, { title: L("Exportar CSV", "Export CSV"), onClick: () => saveFile(`lurk-typed-${stamp}.csv`, typingCsv(rows), "text/csv") }),
      h(NavRow, { title: L("Exportar JSON", "Export JSON"), onClick: () => saveFile(`lurk-typed-${stamp}.json`, JSON.stringify(rows, null, 2), "application/json") }),
      h(NavRow, { title: channelId ? L("Apagar registros deste grupo", "Delete this group's records") : L("Apagar todo o histórico", "Delete all history"), danger: true, onClick: () => confirmDanger(L("Apagar histórico", "Delete history"), L("Essa ação não pode ser desfeita.", "This can't be undone."), () => deleteRecords((r) => !channelId || r.channelId === channelId)) })) : null);
}
function PersonScreen({ userId, channelId }) {
  useBus(historyBus, vipBus);
  const nav = useNav();
  const rows = getHistory().filter((r) => r.userId === userId && (!channelId || r.channelId === channelId)).sort((a, b) => b.lastTypingAt - a.lastTypingAt);
  if (!rows.length) return h(Empty, { icon: "keyboard", title: L("Sem registros", "No records") }, L("Nenhum registro dessa pessoa.", "No records for this person."));
  const latest = rows[0];
  const tries = rows.reduce((n, r) => n + attemptsOf(r).length, 0);
  const [lo, hi] = rows.reduce(([a, b], r) => { const [x, y] = recordRange(r); return [a + x, b + y]; }, [0, 0]);
  const vip = isVip(userId);
  const ignored = isIgnoredUser(userId);
  const chips = [
    latest.isFriend === false ? L("Não é amigo", "Not a friend") : latest.isFriend ? L("Amigo", "Friend") : null,
    latest.channelType === "unknown" ? KIND_LABEL.unknown : null,
    latest.isMessageRequest ? L("Solicitação de mensagem", "Message request") : null,
    rows.some(recordInvisible) ? L("Já digitou invisível", "Has typed while invisible") : null,
  ].filter(Boolean);
  const dmRow = rows.find((r) => r.channelType !== "guild");
  return h(React.Fragment, null,
    h(Hero, { userId, url: latest.avatarURL, status: currentStatus(userId, isFriendOf(userId)), name: displayName(latest), username: usernameOf(userId, latest), chips },
      dmRow ? h(ActionButton, { icon: h(SIcon, { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", size: 18 }), label: L("Mensagem", "Message"), onClick: () => openDM(dmRow.channelId, userId, dmRow.channelType === "group") }) : null,
      h(ActionButton, { icon: h(SIcon, { d: SI.star, size: 18 }), label: vip ? L("É VIP", "VIP") : L("Tornar VIP", "Add VIP"), tone: vip ? "vip" : null, onClick: () => toggleVip(userId, displayName(latest)) }),
      vip ? h(ActionButton, { icon: h(SIcon, { d: SI.sparkle, size: 18 }), label: L("Ver VIP", "View VIP"), onClick: () => nav.push({ type: "vipPerson", userId }) }) : null,
      h(ActionButton, { icon: h(SIcon, { d: SI.ban, size: 18 }), label: ignored ? L("Ignorado", "Ignored") : L("Ignorar", "Ignore"), tone: ignored ? "muted" : null, onClick: () => toggleIgnore("users", userId, usernameOf(userId, latest) || displayName(latest)) })),
    h(Stats, { items: [[rows.length, L(plural(rows.length, "vez", "vezes"), plural(rows.length, "time", "times"))], [tries, L(plural(tries, "tentativa", "tentativas"), plural(tries, "attempt", "attempts"))], [lo < 1000 ? `≤${fmtSecs(hi)}` : `~${fmtSecs(lo)}`, L("digitando", "typing")]] }),
    h(DayList, { items: rows, getTime: (r) => r.lastTypingAt, render: (r) => h(Flash, { key: r.id, isNew: r.lastTypingAt > seenSnap("typing") }, h(SessionRow, { r, showWhere: !channelId })) }),
    h(Group, null, h(NavRow, { title: L("Apagar histórico desta pessoa", "Delete this person's history"), danger: true, onClick: () => confirmDanger(L("Apagar histórico", "Delete history"), L(`Apagar o histórico de ${displayName(latest)}?`, `Delete ${displayName(latest)}'s history?`), () => { deleteRecords((x) => x.userId === userId && (!channelId || x.channelId === channelId)); nav.pop(); }) })));
}

function EmojiView({ e }) {
  const [failed, setFailed] = React.useState(false);
  if (!e) return null;
  if (e.id && !failed) return h("img", { className: "dmtt-emoji", src: `https://cdn.discordapp.com/emojis/${e.id}.${e.animated ? "gif" : "webp"}?size=48`, alt: "", title: `:${e.name}:`, onError: () => setFailed(true) });
  return h("span", { className: "dmtt-emoji-txt" }, e.id ? `:${e.name || "?"}:` : e.name);
}
const MENTION_LABEL = labelMap(
  { ghost: "Ghost pings", reply: "Respostas apagadas", keyword: "Palavras-chave", reaction: "Reações removidas" },
  { ghost: "Ghost pings", reply: "Deleted replies", keyword: "Keywords", reaction: "Removed reactions" });
const NO_TEXT = () => L("[sem texto]", "[no text]");
function MessageCard({ avatar, name, action, meta, time, body, bodyTone, extra, onJump, onDelete }) {
  const [open, setOpen] = React.useState(false);
  const long = typeof body === "string" && body.length > 160;
  return h("div", { className: "dmtt-card" },
    h("div", { className: "dmtt-card-head" },
      avatar,
      h("span", { className: "dmtt-row-main" },
        h("span", { className: "dmtt-row-title" }, name, action ? h("span", { className: "dmtt-card-action" }, " ", action) : null),
        meta ? h("span", { className: "dmtt-row-sub" }, meta) : null),
      time ? h("span", { className: "dmtt-row-time" }, time) : null,
      onDelete ? h("button", { className: "dmtt-del", title: L("Excluir", "Delete"), onClick: onDelete }, h(Icon, { d: ICON_X, size: 12 })) : null),
    body ? h("div", { className: `dmtt-bubble ${bodyTone ? `is-${bodyTone}` : ""}`, onClick: long ? () => setOpen(!open) : undefined, role: long ? "button" : undefined, tabIndex: long ? 0 : undefined, "aria-expanded": long ? open : undefined, onKeyDown: long ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(!open); } } : undefined, style: long ? { cursor: "pointer" } : null }, long && !open ? `${body.slice(0, 160)}…` : body) : null,
    extra || null,
    onJump ? h("button", { className: "dmtt-link", onClick: onJump }, L("Ir pra mensagem", "Jump to message")) : null);
}
function MentionsScreen({ initial = "all" }) {
  useBus(mentionBus, settingsBus);
  const nav = useNav();
  const [seg, setSeg] = useNavState("seg", initial);
  const mKey = (t) => `mention:${t}`;
  const tabCount = useTabSeen({
    all: { keys: MENTION_TYPES.map(mKey) },
    ...Object.fromEntries(MENTION_TYPES.map((t) => [t, { keys: [mKey(t)], count: () => unseenMention(t, seenSnap(mKey(t))) }])),
  }, seg);
  const [q, setQ] = useNavState("q", "");
  const [limit, setLimit] = React.useState(40);
  const all = loadMentions().events;
  const count = (t) => all.filter((e) => e.type === t).length;
  let list = seg === "all" ? all : all.filter((e) => e.type === seg);
  if (q.trim()) { const s = q.trim().toLowerCase(); list = list.filter((e) => [nameOf(e.userId, e), e.username, e.content, e.keyword, e.guildName, e.channelName].some((v) => v && String(v).toLowerCase().includes(s))); }
  const render = (e) => {
    const lived = e.deletedAt && e.createdAt ? fmtDur(e.deletedAt - e.createdAt) : null;
    const action = e.type === "ghost" ? (e.edited ? L("te marcou e tirou a menção", "pinged you, then edited it out") : L("te marcou e apagou", "pinged you, then deleted it"))
      : e.type === "reply" ? L("respondeu você e apagou", "replied to you, then deleted it")
      : e.type === "keyword" ? h("span", null, L("falou ", "said "), h("b", { className: "dmtt-kw" }, e.keyword))
      : h("span", { className: "dmtt-inline" }, L("reagiu ", "reacted "), h(EmojiView, { e: e.emoji }), L(" e tirou", " and removed it"));
    const body = e.type === "reaction" ? (e.myContent ? L(`Sua mensagem: ${e.myContent}`, `Your message: ${e.myContent}`) : null) : (e.content || (e.attachments?.length ? `[${e.attachments.join(", ")}]` : null));
    return h(Flash, { key: e.id, isNew: e.at > seenSnap(mKey(e.type)) }, h(MessageCard, {
      avatar: h(Avatar, { userId: e.userId, url: e.avatarURL, size: 32 }), name: nameOf(e.userId, e), action,
      meta: joinNodes([placeLabel(e), lived ? (e.type === "reaction" ? L(`tirou após ${lived}`, `removed after ${lived}`) : L(`${lived} no ar`, `up for ${lived}`)) : null]),
      time: fmtHM(e.createdAt || e.at), body, bodyTone: e.type === "ghost" || e.type === "reply" ? "deleted" : null,
      extra: h(React.Fragment, null,
        e.type === "reply" && e.replyTo ? h("div", { className: "dmtt-quote" }, h("b", null, L("Em resposta a: ", "In reply to: ")), e.replyTo) : null,
        e.edited && e.newContent != null ? h("div", { className: "dmtt-quote" }, h("b", null, L("Depois da edição: ", "After editing: ")), e.newContent || NO_TEXT()) : null),
      onJump: e.type === "keyword" || e.type === "reaction" ? () => jumpTo(e.guildId, e.channelId, e.messageId) : null,
      onDelete: () => deleteMentionEvents((x) => x.id === e.id),
    }));
  };
  const noKw = seg === "keyword" && !keywordList().length;
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.mentions(), subtitle: L("Ghost pings, respostas apagadas, palavras-chave e reações removidas", "Ghost pings, deleted replies, keywords and removed reactions") }),
    all.length > 8 ? h(Search, { value: q, onChange: setQ }) : null,
    h(Segmented, { value: seg, onChange: (v) => { setSeg(v); setLimit(40); }, options: [["all", L("Todas", "All")], ["ghost", "Ghost", tabCount("ghost") || count("ghost"), !!tabCount("ghost")], ["reply", L("Respostas", "Replies"), tabCount("reply") || count("reply"), !!tabCount("reply")], ["keyword", L("Palavras", "Keywords"), tabCount("keyword") || count("keyword"), !!tabCount("keyword")], ["reaction", L("Reações", "Reactions"), tabCount("reaction") || count("reaction"), !!tabCount("reaction")]] }),
    noKw ? h(Group, { footer: L("Ignora maiúsculas e acentos e só casa a palavra inteira.", "Case- and accent-insensitive, whole words only.") }, h(NavRow, { icon: "at", color: "#ff9f0a", title: L("Configurar palavras-chave", "Set up keywords"), onClick: () => nav.push({ type: "settingsPage", id: "mentions" }) })) : null,
    list.length ? h(DayList, { items: list.slice(0, limit), getTime: (e) => e.at, render }) : (!noKw ? h(Empty, { icon: "at", title: all.length ? L("Nada com esse filtro", "Nothing matches this filter") : L("Tudo limpo", "All clear") }, all.length ? null : L("Ninguém te marcou e apagou ainda.", "No one has pinged you and deleted it yet.")) : null),
    list.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 40) }, L("Mostrar mais", "Show more")) : null,
    list.length ? h(Group, null, h(NavRow, { title: seg === "all" ? L("Apagar todas as menções", "Delete all mentions") : L(`Apagar "${MENTION_LABEL[seg]}"`, `Delete "${MENTION_LABEL[seg]}"`), danger: true, onClick: () => confirmDanger(L("Apagar", "Delete"), L("Essa ação não pode ser desfeita.", "This can't be undone."), () => deleteMentionEvents((e) => seg === "all" || e.type === seg)) })) : null);
}

function gaveUpHistory(userId) {
  return [
    ...getFirstContacts().filter((e) => e.userId === userId).map((e) => ({ at: e.at, kind: "typed" })),
    ...getCanceledReqs().filter((r) => r.userId === userId).map((r) => ({ at: r.canceledAt || r.at, kind: "canceled" })),
    ...getDeclinedSent().filter((r) => r.userId === userId).map((r) => ({ at: r.declinedAt || r.noticedAt || r.at, kind: "declined" })),
  ].sort((a, b) => a.at - b.at);
}
const ordinalPT = (n) => `${n}ª`;
const ordinalEN = (n) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th"}`;
function GaveUpRepeat({ userId, at }) {
  const [open, setOpen] = React.useState(false);
  const all = gaveUpHistory(userId);
  if (all.length < 2) return null;
  const idx = all.findIndex((x) => x.at === at);
  const n = idx >= 0 ? idx + 1 : all.length;
  const others = all.filter((x) => x.at !== at).reverse();
  const when = (t) => (Date.now() - t < DAY ? L(`hoje, ${fmtHM(t)}`, `today, ${fmtHM(t)}`) : `${fmtDate(t).slice(0, 10)}, ${fmtHM(t)}`);
  return h(React.Fragment, null,
    h("span", { className: "dmtt-gu-line" },
      h("button", { className: "dmtt-tag is-orange is-btn", "aria-expanded": open, onClick: (ev) => { ev.stopPropagation(); setOpen(!open); } },
        L(`${ordinalPT(n)} vez`, `${ordinalEN(n)} time`), " ", h("span", { className: `dmtt-gu-chev${open ? " is-open" : ""}`, "aria-hidden": "true" }, "›"))),
    open ? h("span", { className: "dmtt-gu-list" }, others.map((x, i) => h("span", { key: i, className: "dmtt-gu-item" },
      h("span", { className: "dmtt-gu-when" }, when(x.at)),
      h("span", null, x.kind === "typed" ? L("Digitou e não mandou", "Typed and didn't send") : x.kind === "declined" ? L("Recusou seu pedido", "Declined your request") : L("Pediu e cancelou", "Sent a request and canceled"))))) : null);
}
const sentWhen = (at) => (Date.now() - at < DAY ? L(`Você pediu às ${fmtHM(at)}`, `You sent it at ${fmtHM(at)}`) : L(`Você pediu em ${fmtDate(at).slice(0, 10)}, ${fmtHM(at)}`, `You sent it on ${fmtDate(at).slice(0, 10)}, ${fmtHM(at)}`));
function DeclinedSentList({ list }) {
  const same = (a, b) => a.userId === b.userId && a.at === b.at && (a.declinedAt || 0) === (b.declinedAt || 0);
  if (!list.length) return h(Empty, { icon: "userX", title: L("Nenhum pedido recusado", "No declined requests") }, L("Quando alguém recusar um pedido de amizade que você mandou, aparece aqui.", "When someone declines a friend request you sent, it shows up here."));
  return h(DayList, { items: list, getTime: (r) => r.declinedAt || r.noticedAt || r.at, render: (r, i) => h(Flash, { key: `${r.userId}-${r.at}-${i}`, isNew: (r.declinedAt || r.noticedAt || 0) > seenSnap("contacts:declined") },
    h("div", { className: "dmtt-row dmtt-row-top dmtt-row-tap", role: "button", tabIndex: 0, title: UserProfileModal ? L("Ver perfil", "View profile") : L("Abrir conversa", "Open DM"), onClick: () => openProfile(r.userId), onKeyDown: (ev) => { if (ev.target === ev.currentTarget && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); openProfile(r.userId); } } },
      h(Avatar, { userId: r.userId, url: r.avatarURL }),
      h("span", { className: "dmtt-row-main" },
        h("span", { className: "dmtt-row-title" }, nameOf(r.userId, r), r.username ? h("span", { className: "dmtt-row-user" }, ` @${r.username}`) : null),
        h("span", { className: "dmtt-row-sub" }, sentWhen(r.at)),
        h("span", { className: "dmtt-row-sub" }, r.declinedAt ? L(`Recusou após ${fmtDur(r.declinedAt - r.at)}`, `Declined after ${fmtDur(r.declinedAt - r.at)}`) : L("Saiu dos pendentes enquanto o Lurk estava fechado", "Left your pending list while Lurk was closed")),
        h(GaveUpRepeat, { userId: r.userId, at: r.declinedAt || r.noticedAt || r.at })),
      h("span", { className: "dmtt-row-time" }, relTime(r.declinedAt || r.noticedAt || r.at)),
      h("button", { className: "dmtt-del", title: L("Excluir", "Delete"), onClick: (ev) => { ev.stopPropagation(); saveDeclinedSent(getDeclinedSent().filter((x) => !same(x, r))); } }, h(Icon, { d: ICON_X, size: 12 })))) });
}
function ContactsScreen({ initial = "first" }) {
  useBus(reqBus);
  const [seg, setSeg] = useNavState("seg", initial);
  const tabCount = useTabSeen({
    first: { keys: ["contacts:first"], count: () => unseenFirst(seenSnap("contacts:first")) },
    requests: { keys: ["contacts:requests"], count: () => unseenReqs(seenSnap("contacts:requests")) },
    declined: { keys: ["contacts:declined"], count: () => unseenDeclined(seenSnap("contacts:declined")) },
  }, seg);
  const declined = getDeclinedSent();
  const first = getFirstContacts();
  const reqs = getCanceledReqs();
  const pendingCount = Object.keys(getPendingReqs()).length;
  const pendingText = L(`${pendingCount} ${plural(pendingCount, "pedido pendente", "pedidos pendentes")} agora.`, `${pendingCount} pending ${plural(pendingCount, "request", "requests")} right now.`);
  const sameReq = (a, b) => a.userId === b.userId && a.canceledAt === b.canceledAt && a.at === b.at;
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.contacts(), subtitle: L("Quem digitou sem enviar, quem cancelou o pedido de amizade e quem recusou o seu", "People who typed without sending, canceled their friend request or declined yours") }),
    h(Segmented, { value: seg, onChange: setSeg, options: [["first", L("Digitou pela 1ª vez", "First-time typers"), tabCount("first") || first.length, !!tabCount("first")], ["requests", L("Pedidos cancelados", "Canceled requests"), tabCount("requests") || reqs.length, !!tabCount("requests")], ["declined", L("Pedidos recusados", "Declined requests"), tabCount("declined") || declined.length, !!tabCount("declined")]] }),
    seg === "declined" ? h(DeclinedSentList, { list: declined })
    : seg === "first"
      ? (first.length ? h(DayList, { items: first, getTime: (e) => e.at, render: (e) => h(Flash, { key: `${e.userId}-${e.at}`, isNew: e.at > seenSnap("contacts:first") }, h("div", { className: "dmtt-row" },
          h(Avatar, { userId: e.userId, url: e.avatarURL }),
          h("span", { className: "dmtt-row-main" },
            h("span", { className: "dmtt-row-title" }, nameOf(e.userId, e), e.username ? h("span", { className: "dmtt-row-user" }, ` @${e.username}`) : null),
            h("span", { className: "dmtt-row-sub" }, joinNodes([
              e.stoppedAt ? L(`Digitou ${fmtRangeShort(attemptRange({ startedAt: e.at, lastTypingAt: e.stoppedAt, signals: e.stoppedAt > e.at ? 2 : 1 }))} e não enviou`, `Typed ${fmtRangeShort(attemptRange({ startedAt: e.at, lastTypingAt: e.stoppedAt, signals: e.stoppedAt > e.at ? 2 : 1 }))} and didn't send`) : L("Digitou e não enviou", "Typed and didn't send"),
              e.isFriend === false ? L("não é amigo", "not a friend") : null,
              e.isRequest ? L("solicitação de mensagem", "message request") : null])),
            h(GaveUpRepeat, { userId: e.userId, at: e.at })),
          h("span", { className: "dmtt-row-time" }, fmtHM(e.at)),
          h("button", { className: "dmtt-del", title: L("Excluir", "Delete"), onClick: () => saveFirstContacts(getFirstContacts().filter((x) => !(x.userId === e.userId && x.at === e.at))) }, h(Icon, { d: ICON_X, size: 12 })),
          h("button", { className: "dmtt-link", onClick: () => openDM(e.channelId, e.userId, false) }, L("Abrir", "Open")))) })
        : h(Empty, { icon: "userX", title: L("Ninguém novo por aqui", "No one new yet") }, L("Quando alguém que nunca falou com você digitar e parar sem enviar, aparece aqui.", "When someone who never talked to you types and stops without sending, it shows up here.")))
      : (reqs.length ? h(DayList, { items: reqs, getTime: (r) => r.canceledAt || r.at || 0, render: (r, i) => h(Flash, { key: `${r.userId}-${r.canceledAt}-${i}`, isNew: (r.canceledAt || 0) > seenSnap("contacts:requests") }, h("div", { className: "dmtt-row dmtt-row-top dmtt-row-tap", role: "button", tabIndex: 0, title: UserProfileModal ? L("Ver perfil", "View profile") : L("Abrir conversa", "Open DM"), onClick: () => openProfile(r.userId), onKeyDown: (ev) => { if (ev.target === ev.currentTarget && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); openProfile(r.userId); } } },
          h(Avatar, { userId: r.userId, url: r.avatarURL }),
          h("span", { className: "dmtt-row-main" },
            h("span", { className: "dmtt-row-title" }, nameOf(r.userId, r), r.username ? h("span", { className: "dmtt-row-user" }, ` @${r.username}`) : null),
            h("span", { className: "dmtt-row-sub" }, Date.now() - r.at < DAY ? L(`Pediu às ${fmtHM(r.at)}`, `Sent at ${fmtHM(r.at)}`) : L(`Pediu em ${fmtDate(r.at).slice(0, 10)}, ${fmtHM(r.at)}`, `Sent on ${fmtDate(r.at).slice(0, 10)}, ${fmtHM(r.at)}`)),
            h("span", { className: "dmtt-row-sub" }, r.canceledAt ? L(`Cancelou após ${fmtDur(r.canceledAt - r.at)}`, `Canceled after ${fmtDur(r.canceledAt - r.at)}`) : L("Sumiu enquanto o plugin estava desligado", "Gone while the plugin was off")),
            h(GaveUpRepeat, { userId: r.userId, at: r.canceledAt || r.at })),
          h("span", { className: "dmtt-row-time" }, r.canceledAt ? relTime(r.canceledAt) : ""),
          h("button", { className: "dmtt-del", title: L("Excluir", "Delete"), onClick: (ev) => { ev.stopPropagation(); saveCanceledReqs(getCanceledReqs().filter((x) => !sameReq(x, r))); } }, h(Icon, { d: ICON_X, size: 12 })))) })
        : h(Empty, { icon: "userX", title: L("Nenhum pedido cancelado", "No canceled requests") }, pendingText)),
    (seg === "first" ? first.length : seg === "declined" ? declined.length : reqs.length) ? h(Group, { footer: seg === "requests" ? `${pendingText} ${L("Suas recusas não entram.", "Requests you declined aren't listed.")}` : seg === "declined" ? L("Pedidos que você mandou e a pessoa recusou. Os que você mesmo cancelou não entram.", "Requests you sent that the person declined. Ones you canceled yourself aren't listed.") : null },
      h(NavRow, { title: L("Limpar lista", "Clear list"), danger: true, onClick: () => confirmDanger(L("Limpar lista", "Clear list"), L("Essa ação não pode ser desfeita.", "This can't be undone."), () => (seg === "first" ? saveFirstContacts([]) : seg === "declined" ? saveDeclinedSent([]) : saveCanceledReqs([]))) })) : null);
}

function fmtAge(ms) {
  const hrs = ms / 3600000;
  if (hrs < 1) return L("menos de 1 hora", "under 1 hour");
  if (hrs < 48) { const n = Math.floor(hrs); return L(`${n} ${plural(n, "hora", "horas")}`, `${n} ${plural(n, "hour", "hours")}`); }
  const days = hrs / 24;
  if (days < 60) { const n = Math.floor(days); return L(`${n} dias`, `${n} days`); }
  if (days < 365) { const n = Math.floor(days / 30.44); return L(`${n} ${plural(n, "mês", "meses")}`, `${n} ${plural(n, "month", "months")}`); }
  const n = Math.floor(days / 365.25); return L(`${n} ${plural(n, "ano", "anos")}`, `${n} ${plural(n, "year", "years")}`);
}
const ALERT_MUTED = { focus: () => L("silenciado pelo modo foco", "muted by focus mode"), quiet: () => L("silenciado pelo horário de silêncio", "muted by quiet hours"), discreet: () => L("silenciado pelo modo discreto", "muted by discreet mode") };
function alertHow(a) {
  if (a.muted) return ALERT_MUTED[a.muted]?.() || L("silenciado", "muted");
  return [a.sound ? L("som", "sound") : null, a.toast ? L("aviso na tela", "on-screen alert") : null, a.desktop ? L("notificação do Windows", "desktop notification") : null].filter(Boolean).join(" + ") || L("nada", "nothing");
}
function AlertsScreen() {
  const [, force] = React.useState(0);
  React.useEffect(() => { const f = () => force((x) => x + 1); alertBus.subs.add(f); return () => alertBus.subs.delete(f); }, []);
  useTicker(60000);
  const [q, setQ] = useNavState("alertsQ", "");
  const list = getAlerts();
  const query = normalize(q.trim());
  const shown = query ? list.filter((a) => normalize(`${a.title} ${a.text}`).includes(query)) : list;
  const days = [];
  for (const a of shown) {
    const key = new Date(a.at).toDateString();
    const last = days[days.length - 1];
    if (last?.key === key) last.items.push(a); else days.push({ key, at: a.at, items: [a] });
  }
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.alerts(), subtitle: L("Cada som e aviso que o Lurk deu, com o motivo", "Every sound and alert Lurk gave, and why") }),
    list.length > 8 ? h(Search, { value: q, onChange: setQ }) : null,
    !list.length ? h(Empty, { icon: "bell", title: L("Nenhum alerta ainda", "No alerts yet") }, L("Quando o Lurk tocar um som ou mostrar um aviso, o motivo aparece aqui.", "When Lurk plays a sound or shows an alert, the reason shows up here."))
    : !shown.length ? h(Empty, { icon: "search", title: L("Nada encontrado", "Nothing found") })
    : days.map((d) => h(Group, { key: d.key, header: dayLabel(d.at) }, d.items.map((a, i) => h("div", { key: `${a.at}-${i}`, className: "dmtt-row" },
        a.icon ? h(Avatar, { url: a.icon, size: 32 }) : h("span", { className: "dmtt-alert-ico" }, h(Icon, { d: SI.bell, size: 16 })),
        h("span", { className: "dmtt-row-main" },
          h("span", { className: "dmtt-row-title dmtt-alert-text" }, a.text),
          h("span", { className: "dmtt-row-sub" }, `${fmtHM(a.at)} · ${a.title} · ${alertHow(a)}`)))))),
    list.length ? h(Group, { footer: L(`Guarda os últimos ${ALERT_MAX} alertas.`, `Keeps the last ${ALERT_MAX} alerts.`) }, h(NavRow, { title: L("Limpar alertas", "Clear alerts"), danger: true, onClick: () => confirmDanger(L("Limpar alertas", "Clear alerts"), L("Essa ação não pode ser desfeita.", "This can't be undone."), () => { alertCache = []; flushAlerts(); alertBus.emit(); }) })) : null);
}
function fmtAgo(at) {
  const ms = Date.now() - at;
  if (ms < 60000) return L("agora", "now");
  const m = Math.floor(ms / 60000);
  if (m < 60) return L(`há ${m} min`, `${m} min ago`);
  const hh = Math.floor(m / 60);
  if (hh < 24) return L(`há ${hh} h`, `${hh}h ago`);
  const d = Math.floor(hh / 24);
  if (d < 30) return L(`há ${d} ${plural(d, "dia", "dias")}`, `${d} ${plural(d, "day", "days")} ago`);
  return L(`há ${fmtAge(ms)}`, `${fmtAge(ms)} ago`);
}
function useFlash(isNew) {
  const [on, setOn] = React.useState(isNew);
  React.useEffect(() => { if (!isNew) return; const t = setTimeout(() => setOn(false), 4000); return () => clearTimeout(t); }, []);
  return on;
}
function NitroMark({ prof }) {
  const [broken, setBroken] = React.useState(false);
  if (!prof?.nitro) return null;
  return prof.nitroIcon && !broken
    ? h("img", { className: "dmtt-nitro-img", src: prof.nitroIcon, alt: "Nitro", title: prof.nitroTitle || "Nitro", onError: () => setBroken(true) })
    : h("span", { className: "dmtt-tag is-nitro", title: "Nitro" }, "Nitro");
}
function RequestActions({ r }) {
  const [busy, setBusy] = React.useState(null);
  const act = async (accept, confirmStranger) => {
    if (busy) return;
    setBusy(accept ? "accept" : "decline");
    try { await respondRequest(r.id, accept, confirmStranger); }
    catch (e) {
      if (accept && e?.stranger && !confirmStranger) {
        setBusy(null);
        UI.showConfirmationModal(L("Aceitar pedido de um desconhecido?", "Accept a request from a stranger?"),
          L(`Você não tem amigos em comum com ${r.name}. Aceitar mesmo assim?`, `You have no mutual friends with ${r.name}. Accept anyway?`),
          { confirmText: L("Aceitar", "Accept"), cancelText: L("Cancelar", "Cancel"), onConfirm: () => act(true, true) });
        return;
      }
      Logger.error("friend request", e);
      const msg = e?.captcha ? L("O Discord pediu uma verificação. Abra o perfil da pessoa pra responder ao pedido.", "Discord asked for a verification. Open the person's profile to respond to the request.")
        : e?.status === 429 ? L("O Discord pediu pra esperar um pouco. Tente de novo em instantes.", "Discord asked to wait a bit. Try again in a moment.")
        : accept ? L("Não foi possível aceitar o pedido.", "Couldn't accept the request.") : L("Não foi possível recusar o pedido.", "Couldn't decline the request.");
      toast(msg, { type: "error" });
      setBusy(null);
    }
  };
  return h("span", { className: "dmtt-fr-actions" },
    h("button", { className: "dmtt-frbtn is-primary", disabled: !!busy, onClick: () => act(true) }, busy === "accept" ? L("Aceitando…", "Accepting…") : L("Aceitar", "Accept")),
    h("button", { className: "dmtt-frbtn", disabled: !!busy, onClick: () => act(false) }, busy === "decline" ? L("Recusando…", "Declining…") : L("Recusar", "Decline")),
    h("button", { className: "dmtt-frbtn is-plain", onClick: () => openProfile(r.id) }, UserProfileModal ? L("Ver perfil", "View profile") : L("Abrir conversa", "Open DM")));
}
function HoverInfo({ content, children, className }) {
  const [pos, setPos] = React.useState(null);
  const ref = React.useRef(null);
  const show = () => { const r = ref.current?.getBoundingClientRect(); if (r) setPos({ x: r.left + r.width / 2, y: r.top, b: r.bottom }); };
  const portal = ReactDOMClient?.createPortal || BdApi.ReactDOM?.createPortal;
  const pop = pos && content ? h("div", { className: "dmtt-hover", style: pos.y > 160 ? { left: pos.x, top: pos.y - 8, transform: "translate(-50%, -100%)" } : { left: pos.x, top: pos.b + 8, transform: "translateX(-50%)" } }, content) : null;
  return h("span", { ref, className: `dmtt-hover-anchor ${className || ""}`, onMouseEnter: show, onMouseLeave: () => setPos(null) }, children, pop && portal ? portal(pop, document.body) : null);
}
function HoverList({ title, items, empty }) {
  const shown = items.slice(0, 12);
  return h("div", null,
    h("div", { className: "dmtt-hover-title" }, title),
    shown.length ? shown.map((x, i) => h("div", { key: i, className: "dmtt-hover-item" }, x)) : h("div", { className: "dmtt-hover-item is-muted" }, empty),
    items.length > shown.length ? h("div", { className: "dmtt-hover-item is-muted" }, L(`e mais ${items.length - shown.length}`, `and ${items.length - shown.length} more`)) : null);
}
const FR_ICONS = {
  age: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  friends: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7.5M22 21v-1a6 6 0 0 0-4-5.6",
  servers: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
};
function FactChip({ icon, value, hover, muted }) {
  return h(HoverInfo, { content: hover, className: `dmtt-chip ${muted ? "is-muted" : ""}` }, h(SIcon, { d: icon, size: 13 }), h("span", null, value));
}
function SentActions({ r }) {
  const [busy, setBusy] = React.useState(false);
  const cancel = () => UI.showConfirmationModal(L(`Cancelar o pedido pra ${r.name}?`, `Cancel the request to ${r.name}?`), L("A pessoa deixa de ver o seu pedido. Você pode mandar outro depois.", "They'll no longer see your request. You can send another one later."), {
    danger: true, confirmText: L("Cancelar pedido", "Cancel request"), cancelText: L("Voltar", "Go back"),
    onConfirm: async () => {
      setBusy(true);
      try { await respondRequest(r.id, false); }
      catch (e) { Logger.error("cancel request", e); toast(L("Não foi possível cancelar o pedido.", "Couldn't cancel the request."), { type: "error" }); }
      setBusy(false);
    },
  });
  return h("span", { className: "dmtt-fr-actions" },
    h("button", { className: "dmtt-frbtn", disabled: busy, onClick: cancel }, busy ? L("Cancelando…", "Canceling…") : L("Cancelar pedido", "Cancel request")),
    h("button", { className: "dmtt-frbtn is-plain", onClick: () => openProfile(r.id) }, UserProfileModal ? L("Ver perfil", "View profile") : L("Abrir conversa", "Open DM")));
}
function RequestRow({ r, isNew, showSpamWhy, outgoing }) {
  useTicker(30000);
  const flash = useFlash(isNew);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver !== "function") { queueProfile(r.id); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { queueProfile(r.id); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, [r.id]);
  const p = r.prof;
  const guildName = (gid) => safe(() => GuildStore?.getGuild?.(gid)?.name) || gid;
  const mf = p.mutualFriends;
  const mg = p.mutualGuilds;
  const pending = !p.loaded;
  const created = r.created ? new Date(r.created).toLocaleDateString(dateLocale(), { day: "2-digit", month: "long", year: "numeric" }) : null;
  const sent = new Date(r.sentAt).toLocaleString(dateLocale(), { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const spamTag = showSpamWhy && r.spam?.why === "declined" ? L("Já recusado", "Declined before") : showSpamWhy && r.spam?.why === "guild" ? L(`Servidor ignorado: ${guildName(r.spam.guildId)}${r.spam.left ? " (saiu)" : ""}`, `Ignored server: ${guildName(r.spam.guildId)}${r.spam.left ? " (left)" : ""}`) : null;
  return h("div", { ref, className: `dmtt-row dmtt-fr ${flash ? "is-flash" : ""}` },
    h(Avatar, { userId: r.id, url: r.avatarURL, size: 40 }),
    h("span", { className: "dmtt-row-main" },
      h("span", { className: "dmtt-fr-head" },
        h("span", { className: "dmtt-row-title dmtt-fr-name" }, isNew ? h("span", { className: "dmtt-newdot", title: L("Novo", "New") }) : null, r.name, h(NitroMark, { prof: p }), r.username ? h("span", { className: "dmtt-fr-user" }, `@${r.username}`) : null),
        h(HoverInfo, { content: L(`Pedido enviado em ${sent}`, `Request sent on ${sent}`), className: "dmtt-fr-time" }, fmtAgo(r.sentAt))),
      h("span", { className: "dmtt-frchips" },
        r.created ? h(FactChip, { icon: FR_ICONS.age, value: fmtAge(Date.now() - r.created), hover: L(`Conta criada em ${created}`, `Account created on ${created}`) }) : null,
        h(FactChip, { icon: FR_ICONS.friends, value: pending ? "…" : mf == null ? "—" : String(mf), muted: pending || !mf,
          hover: pending ? L("Carregando amigos em comum…", "Loading mutual friends…") : h(HoverList, { title: L("Amigos em comum", "Mutual friends"), items: p.friendNames || [], empty: mf == null ? L("Não foi possível carregar", "Couldn't load") : L("Nenhum", "None") }) }),
        h(FactChip, { icon: FR_ICONS.servers, value: String(mg.length), muted: !mg.length,
          hover: h(HoverList, { title: L("Servidores em comum", "Mutual servers"), items: mg.map(guildName), empty: L("Nenhum", "None") }) })),
      outgoing ? h("span", { className: "dmtt-row-sub", style: { marginTop: 4 } }, L(`Aguardando resposta há ${fmtDur(Date.now() - r.sentAt)}`, `Waiting for a reply for ${fmtDur(Date.now() - r.sentAt)}`)) : null,
      outgoing ? (() => { const n = getDeclinedSent().filter((x) => x.userId === r.id && x.declinedAt).length; return n || r.fresh ? h("span", { className: "dmtt-fr-tags" }, n ? h("span", { className: "dmtt-tag is-purple" }, L(`Já recusou você ${n}×`, `Declined you ${n}× before`)) : null, r.fresh ? h("span", { className: "dmtt-tag is-orange" }, L("Conta nova", "New account")) : null) : null; })()
      : (r.bot || r.fresh || spamTag || r.declined) ? h("span", { className: "dmtt-fr-tags" },
        r.declined ? h("span", { className: "dmtt-tag is-purple", title: L(`Recusado ${r.declined.count}× · primeira vez em ${fmtDate(r.declined.firstAt).slice(0, 10)}`, `Declined ${r.declined.count}× · first on ${fmtDate(r.declined.firstAt).slice(0, 10)}`) }, r.declined.count > 1 ? L(`Recusado ${r.declined.count}×`, `Declined ${r.declined.count}×`) : L(`Você recusou em ${fmtDate(r.declined.lastAt).slice(0, 5)}`, `You declined on ${new Date(r.declined.lastAt).toLocaleDateString("en-US", { month: "2-digit", day: "2-digit" })}`)) : null,
        r.bot ? h("span", { className: "dmtt-tag is-red" }, L("Possível bot", "Possible bot")) : null,
        r.fresh ? h("span", { className: "dmtt-tag is-orange" }, L("Conta nova", "New account")) : null,
        spamTag ? h("span", { className: "dmtt-tag" }, spamTag) : null) : null,
      outgoing ? h(SentActions, { r }) : h(RequestActions, { r })));
}
function RemovedRow({ r, isNew }) {
  useTicker(30000);
  const flash = useFlash(isNew);
  return h("button", { className: `dmtt-row dmtt-fr ${flash ? "is-flash" : ""}`, title: L("Abrir conversa", "Open DM"), onClick: () => openDM(null, r.userId, false) },
    h(Avatar, { userId: r.userId, url: r.avatarURL, size: 36 }),
    h("span", { className: "dmtt-row-main" },
      h("span", { className: "dmtt-row-title dmtt-fr-name" }, isNew ? h("span", { className: "dmtt-newdot", title: L("Novo", "New") }) : null, nameOf(r.userId, r), r.username ? h("span", { className: "dmtt-fr-user" }, `@${r.username}`) : null),
      h("span", { className: "dmtt-row-sub" }, r.away ? L("Te removeu enquanto seu Discord estava fechado", "Removed you while your Discord was closed") : L("Te removeu da lista de amigos", "Removed you as a friend"))),
    h("span", { className: "dmtt-row-time", title: fmtDate(r.at) }, r.away ? L(`visto ${fmtAgo(r.at)}`, `noticed ${fmtAgo(r.at)}`) : fmtAgo(r.at)),
    h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })));
}
function FriendsScreen({ tab: initialTab }) {
  useBus(friendsBus, settingsBus);
  const nav = useNav();
  const [seen] = React.useState(() => ({ req: getReqSeen(), rem: getRemovedSeen() }));
  const [tab, setTab] = useNavState("tab", initialTab || "requests");
  const [rf, setRf] = useNavState("rf", "all");
  const [q, setQ] = useNavState("q", "");
  const [limit, setLimit] = React.useState(40);
  const more = (n) => (n > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 60) }, L(`Mostrar mais (${n - limit})`, `Show more (${n - limit})`)) : null);
  const query = normalize(q.trim());
  const matches = (id, x) => !query || normalize(`${nameOf(id, x || {})} ${usernameOf(id) || x?.username || ""}`).includes(query);
  const [opened, setOpened] = React.useState(() => new Set([tab]));
  React.useEffect(() => { if (tab === "requests") markReqSeen(); else if (tab === "removed") markRemovedSeen(); setOpened((o) => new Set([...o, tab])); }, [tab]);
  if (!getSettings().friendsEnabled) {
    return h(React.Fragment, null, h(LargeTitle, { title: NAMES.friends() }),
      h(Group, null, h(NavRow, { icon: "personBell", color: "#34c759", title: L("Ativar Solicitações", "Turn on Requests"), onClick: () => nav.push({ type: "settingsPage", id: "friends" }) })));
  }
  const all = friendRequests();
  const pending = all.filter((r) => !r.spam);
  const filters = { all: () => true, mutual: (r) => (r.prof.mutualFriends || 0) > 0, fresh: (r) => r.fresh, bot: (r) => r.bot };
  const counts = Object.fromEntries(Object.entries(filters).map(([key, f]) => [key, pending.filter(f).length]));
  const filtered = pending.filter(filters[rf] || filters.all);
  const shown = filtered.filter((r) => matches(r.id, r));
  const bots = pending.filter((r) => r.bot);
  const spam = all.filter((r) => r.spam);
  const removedAll = getRemovedFriends();
  const removed = removedAll.filter((r) => matches(r.userId, r));
  const sentAll = getSettings().sentReqTrack ? sentRequests() : [];
  const sentShown = sentAll.filter((r) => matches(r.id, r));
  const newReq = opened.has("requests") ? 0 : shown.filter((r) => r.sentAt > seen.req).length;
  const newRem = opened.has("removed") ? 0 : removedAll.filter((r) => r.at > seen.rem).length;
  const rules = getSpamGuilds().length + (getSettings().spamHideBots ? 1 : 0) + (getSettings().spamDeclined ? 1 : 0);
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.friends(), subtitle: L("Pedidos de amizade, quem te removeu e quem desistiu", "Friend requests, who removed you and who gave up") }),
    h(Group, null, h(NavRow, { icon: "userX", color: "#30d158", title: NAMES.contacts(), subtitle: L("Quem digitou e não mandou, cancelou o pedido ou recusou o seu", "Who typed and didn't send, canceled their request or declined yours"), badge: unseenGaveUp(seenOf), onClick: () => nav.push({ type: "contacts" }) })),
    h(Segmented, { value: tab, onChange: setTab, options: [["requests", L("Recebidos", "Received"), newReq || null, true], ["sent", L("Enviados", "Sent"), sentAll.length || null, false], ["removed", L("Te removeram", "Removed you"), newRem || null, true]] }),
    (tab === "requests" ? pending.length : tab === "sent" ? sentAll.length : removedAll.length) ? h(Search, { value: q, onChange: setQ, placeholder: L("Buscar por nome ou @", "Search by name or @") }) : null,
    tab === "sent" ? (sentShown.length
      ? h(Group, { header: L(`${sentShown.length} ${plural(sentShown.length, "pedido enviado", "pedidos enviados")} sem resposta`, `${sentShown.length} sent ${plural(sentShown.length, "request", "requests")} with no reply`), footer: L("Se a pessoa recusar, o pedido vai pra Desistiram › Pedidos recusados. Se aceitar, ele só some daqui.", "If they decline, the request moves to Gave up › Declined requests. If they accept, it just leaves this list.") }, sentShown.map((r) => h(RequestRow, { key: r.id, r, isNew: false, outgoing: true })))
      : sentAll.length ? h(Empty, { icon: "search", title: L("Ninguém encontrado", "No one found") }, L(`Nenhum pedido enviado com "${q.trim()}".`, `No sent requests matching "${q.trim()}".`))
      : h(Empty, { icon: "personBell", title: L("Nenhum pedido enviado", "No sent requests") }, getSettings().sentReqTrack ? L("Os pedidos de amizade que você mandar e ainda estiverem sem resposta aparecem aqui.", "Friend requests you send that haven't been answered yet show up here.") : L("Ligue \"Pedidos enviados e recusados\" em Ajustes › Solicitações.", "Turn on \"Sent and declined requests\" in Settings › Requests.")))
    : tab === "requests" ? h(React.Fragment, null,
      h(Group, null,
        h(NavRow, { icon: "shield", color: "#ff9f0a", title: NAMES.spamFilter(), detail: rules ? String(rules) : L("Desligado", "Off"), onClick: () => nav.push({ type: "spamFilter" }) }),
        h(NavRow, { icon: "ban", color: "#8e8e93", title: "Spam", detail: String(spam.length), onClick: () => nav.push({ type: "spam" }) })),
      h(BulkProgress),
      pending.length ? h(Chips, { label: L("Filtrar", "Filter"), value: rf, onChange: setRf, options: [["all", L("Todos", "All"), counts.all], ["mutual", L("Em comum", "Mutual"), counts.mutual], ["fresh", L("Conta nova", "New account"), counts.fresh], ["bot", "Bots", counts.bot]] }) : null,
      shown.length ? h(Group, { header: L(`${shown.length} ${plural(shown.length, "pedido pendente", "pedidos pendentes")}`, `${shown.length} pending ${plural(shown.length, "request", "requests")}`) }, shown.slice(0, limit).map((r) => h(RequestRow, { key: r.id, r, isNew: r.sentAt > seen.req })))
        : query && filtered.length ? h(Empty, { icon: "search", title: L("Ninguém encontrado", "No one found") }, L(`Nenhum pedido com "${q.trim()}".`, `No requests matching "${q.trim()}".`))
        : pending.length ? h(Empty, { icon: "search", title: L("Nenhum pedido neste filtro", "No requests match this filter") }, rf === "mutual" || rf === "bot" ? L("Amigos em comum e possíveis bots aparecem conforme os perfis carregam, enquanto você rola a lista.", "Mutual friends and possible bots show up as profiles load while you scroll the list.") : null)
        : h(Empty, { icon: "personBell", title: L("Nenhum pedido pendente", "No pending requests") }, L("Quando alguém te mandar um pedido de amizade, aparece aqui.", "When someone sends you a friend request, it shows up here.")),
      more(shown.length),
      bots.length && !bulk.running && !query ? h(Group, { footer: L("Só conta quem já teve o perfil carregado.", "Only counts people whose profile has loaded.") }, h(NavRow, { title: L(`Recusar todos os possíveis bots (${bots.length})`, `Decline all possible bots (${bots.length})`), danger: true, onClick: () => confirmBulk(bots.map((r) => r.id), "bots", L("Recusar possíveis bots", "Decline possible bots")) })) : null,
      null)
    : h(React.Fragment, null,
      removed.length ? h(Group, null, removed.slice(0, limit).map((r, i) => h(RemovedRow, { key: `${r.userId}-${r.at}-${i}`, r, isNew: r.at > seen.rem })))
        : removedAll.length ? h(Empty, { icon: "search", title: L("Ninguém encontrado", "No one found") }, L(`Ninguém com "${q.trim()}" te removeu.`, `No one matching "${q.trim()}" removed you.`))
        : h(Empty, { icon: "personBell", title: L("Ninguém te removeu", "No one removed you") }, L("Quando alguém desfizer a amizade com você, aparece aqui.", "When someone unfriends you, it shows up here.")),
      more(removed.length),
      removedAll.length && !query ? h(Group, null, h(NavRow, { title: L("Limpar lista", "Clear list"), danger: true, onClick: () => confirmDanger(L("Limpar lista", "Clear list"), L("Essa ação não pode ser desfeita.", "This can't be undone."), () => saveRemovedFriends([])) })) : null));
}
function SpamListScreen() {
  useBus(friendsBus, settingsBus);
  const [q, setQ] = useNavState("q", "");
  const query = normalize(q.trim());
  const spam = friendRequests().filter((r) => r.spam);
  const [limit, setLimit] = React.useState(40);
  const shown = spam.filter((r) => !query || normalize(`${nameOf(r.id, r)} ${usernameOf(r.id) || r.username || ""}`).includes(query));
  return h(React.Fragment, null,
    h(LargeTitle, { title: "Spam", subtitle: L("Pedidos pendentes escondidos pelo filtro anti-spam", "Pending requests hidden by the spam filter") }),
    h(BulkProgress),
    spam.length ? h(Search, { value: q, onChange: setQ, placeholder: L("Buscar por nome ou @", "Search by name or @") }) : null,
    spam.length && !bulk.running && !query ? h(Group, null, h(NavRow, { title: L(`Recusar todos (${spam.length})`, `Decline all (${spam.length})`), danger: true, onClick: () => confirmBulk(spam.map((r) => r.id), "spam", L("Recusar todo o Spam", "Decline all of Spam")) })) : null,
    shown.length ? h(React.Fragment, null, h(Group, null, shown.slice(0, limit).map((r) => h(RequestRow, { key: r.id, r, isNew: false, showSpamWhy: true }))), shown.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 60) }, L("Mostrar mais", "Show more")) : null)
      : spam.length ? h(Empty, { icon: "search", title: L("Ninguém encontrado", "No one found") }, L(`Nenhum pedido com "${q.trim()}" no Spam.`, `No requests matching "${q.trim()}" in Spam.`))
      : h(Empty, { icon: "shield", title: L("Nada no spam", "Nothing in spam") }));
}
function SpamFilterScreen() {
  useBus(friendsBus, settingsBus);
  const [q, setQ] = React.useState("");
  const selected = getSpamGuilds();
  const guilds = Object.values(safe(() => GuildStore?.getGuilds?.()) || {}).map((g) => ({ id: g.id, name: g.name, icon: g.icon }));
  const query = normalize(q.trim());
  const list = guilds.filter((g) => !query || normalize(g.name).includes(query)).sort((a, b) => (selected.includes(b.id) - selected.includes(a.id)) || a.name.localeCompare(b.name));
  const toggle = (id) => saveSpamGuilds(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  const iconOf = (g) => (g.icon ? `https://cdn.discordapp.com/icons/${g.id}/${g.icon}.webp?size=64` : null);
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.spamFilter(), subtitle: L("O que cair aqui vai pra Spam em vez de aparecer nos novos pedidos", "Anything caught here goes to Spam instead of New requests") }),
    h(Group, { header: L("Pedidos repetidos", "Repeat requests"), footer: L("Quem você já recusou antes e mandou pedido de novo.", "People you declined before who sent a request again.") },
      h(SettingRow, { item: sw("spamDeclined", L("Mandar quem eu já recusei pra Spam", "Move people I declined to Spam")) })),
    h(Group, { header: L("Possíveis bots", "Possible bots"), footer: L(`Conta com até ${getSettings().friendsBotDays} dias, sem amigos em comum, sem contas conectadas e sem Nitro.`, `Account up to ${getSettings().friendsBotDays} days old, with no mutual friends, no connected accounts and no Nitro.`) },
      h(SettingRow, { item: sw("spamHideBots", L("Mandar possíveis bots pra Spam", "Move possible bots to Spam")) })),
    h(Group, { header: L(`Servidores ignorados${selected.length ? ` (${selected.length})` : ""}`, `Ignored servers${selected.length ? ` (${selected.length})` : ""}`), footer: L("Pedidos de quem está nesses servidores vão pra Spam. Se a pessoa sair do servidor depois de mandar o pedido, ela continua no Spam.", "Requests from people in these servers go to Spam. If they leave the server after sending the request, they stay in Spam.") },
      h("div", { className: "dmtt-row dmtt-row-search" }, h(Search, { value: q, onChange: setQ, placeholder: L("Buscar servidor pelo nome", "Search servers by name") })),
      list.slice(0, 200).map((g) => h("button", { key: g.id, className: "dmtt-row", onClick: () => toggle(g.id) },
        iconOf(g) ? h("img", { className: "dmtt-guild-ic", src: iconOf(g), alt: "" }) : h("span", { className: "dmtt-guild-ic is-text" }, (g.name || "?").split(/\s+/).map((w) => w[0]).join("").slice(0, 3)),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, g.name)),
        h("span", { className: `dmtt-check ${selected.includes(g.id) ? "is-on" : ""}` }, selected.includes(g.id) ? "✓" : ""))),
      !list.length ? h("div", { className: "dmtt-row" }, h("span", { className: "dmtt-row-sub" }, L("Nenhum servidor encontrado", "No servers found"))) : null));
}
const CONN_NAMES = { battlenet: "Battle.net", bluesky: "Bluesky", bungie: "Bungie", crunchyroll: "Crunchyroll", ebay: "eBay", epicgames: "Epic Games", facebook: "Facebook", github: "GitHub", instagram: "Instagram", leagueoflegends: "League of Legends", mastodon: "Mastodon", paypal: "PayPal", playstation: "PlayStation", reddit: "Reddit", riotgames: "Riot Games", roblox: "Roblox", spotify: "Spotify", skype: "Skype", steam: "Steam", tiktok: "TikTok", twitch: "Twitch", twitter: "X", xbox: "Xbox", youtube: "YouTube" };
const connName = (t) => (t === "domain" ? L("Domínio", "Domain") : CONN_NAMES[t] || (t ? t.charAt(0).toUpperCase() + t.slice(1) : "?"));
const avatarImg = (id, hash) => (hash ? `https://cdn.discordapp.com/avatars/${id}/${hash}.${String(hash).startsWith("a_") ? "gif" : "png"}?size=64` : defaultAvatar(UserStore?.getUser?.(id), id));
const bannerImg = (id, hash) => (hash ? `https://cdn.discordapp.com/banners/${id}/${hash}.png?size=300` : null);
function profileChangeText(e) {
  switch (e.field) {
    case "name": return [L("mudou o nome", "changed their name"), `${e.from || "—"} → ${e.to || "—"}`];
    case "username": return [L("mudou o @", "changed their username"), `@${e.from} → @${e.to}`];
    case "avatar": return [L("mudou a foto", "changed their avatar"), null];
    case "banner": return [e.to ? L("mudou o banner", "changed their banner") : L("removeu o banner", "removed their banner"), null];
    case "pronouns": return [L("mudou os pronomes", "changed their pronouns"), `${e.from || "—"} → ${e.to || "—"}`];
    case "bio": return [e.to ? L("mudou a bio", "changed their bio") : L("apagou a bio", "cleared their bio"), null];
    case "status":
      if (!e.to && !e.toEmoji) return [L("removeu o status", "cleared their status"), null];
      if (!e.from && !e.fromEmoji) return [L("definiu um status", "set a status"), null];
      return [L("mudou o status", "changed their status"), null];
    case "connection": return [e.action === "added" ? L(`conectou ${connName(e.conn?.type)}`, `connected ${connName(e.conn?.type)}`) : L(`removeu ${connName(e.conn?.type)}`, `removed ${connName(e.conn?.type)}`), e.conn?.name || null];
    case "guildJoin": return [L("entrou num servidor em comum", "joined a shared server"), null];
    case "guildLeave": return [L("saiu de um servidor em comum", "left a shared server"), null];
    default: return [e.field, null];
  }
}
const fmtWindow = (a, b) => (b - a < 120000 ? fmtDM(b) : startOfDay(a) === startOfDay(b) ? `${fmtDM(a)}–${fmtHM(b)}` : [`${fmtDM(a)} –`, fmtDM(b)]);
function GuildPill({ id, name }) {
  const g = safe(() => GuildStore?.getGuild?.(id));
  const label = g?.name || name || L("Servidor", "Server");
  const initials = label.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return h("span", { className: "dmtt-srv-pill", title: label },
    g?.icon ? h("img", { className: "dmtt-srv-ico", src: `https://cdn.discordapp.com/icons/${id}/${g.icon}.png?size=32`, alt: "" }) : h("span", { className: "dmtt-srv-ico", "aria-hidden": "true" }, initials),
    h("span", { className: "dmtt-srv-name" }, label));
}
function ServerFacts({ e }) {
  const cells = e.field === "guildJoin"
    ? (e.joinFrom ? [[L("Entrou", "Joined"), fmtWindow(e.joinFrom, e.joinTo)]] : [])
    : [[L("Entrou", "Joined"), e.joinedAt ? fmtDM(e.joinedAt) : L("Antes do aviso", "Before the alert")],
      [L("Saiu", "Left"), fmtWindow(e.leftFrom, e.leftTo)],
      [L("Ficou", "Stayed"), e.joinedAt ? `~${fmtDur(leaveStay(e))}` : "—", true]];
  if (!cells.length) return null;
  return h("span", { className: "dmtt-srv-facts", style: { gridTemplateColumns: `repeat(${cells.length}, auto)` } }, cells.map(([k, v, strong]) => h("span", { key: k, className: "dmtt-srv-fact" },
    h("span", { className: "dmtt-srv-k" }, k),
    h("span", { className: `dmtt-srv-v${strong ? " is-strong" : ""}` }, Array.isArray(v) ? v.map((x, i) => h("span", { key: i, className: "dmtt-srv-line" }, x)) : v))));
}
function CsText({ text, emoji, emojiId, animated }) {
  const [broken, setBroken] = React.useState(false);
  return h("span", { className: "dmtt-cs" },
    emojiId && !broken ? h("img", { onError: () => setBroken(true), className: "dmtt-cs-emoji", src: `https://cdn.discordapp.com/emojis/${emojiId}.${animated ? "gif" : "png"}?size=32`, alt: emoji || "", title: emoji ? `:${emoji}:` : "" }) : emoji ? h("span", { className: "dmtt-cs-uni" }, emojiId ? `:${emoji}:` : emoji) : null,
    text ? h("span", null, text) : null);
}
function ProfileChangeRow({ e, isNew, showName }) {
  const [what, detail] = profileChangeText(e);
  const flash = useFlash(isNew);
  return h("div", { className: `dmtt-row dmtt-fr dmtt-pc ${flash ? "is-flash" : ""}` },
    h(Avatar, { userId: e.userId, size: 32 }),
    h("span", { className: "dmtt-row-main" },
      h("span", { className: "dmtt-row-title dmtt-fr-name" }, isNew ? h("span", { className: "dmtt-newdot" }) : null, showName ? h("b", null, nameOf(e.userId, getVipList()[e.userId] || {})) : null, h("span", { className: "dmtt-pc-what" }, what)),
      detail ? h("span", { className: "dmtt-row-sub" }, detail) : null,
      e.field === "avatar" ? h("span", { className: "dmtt-pc-imgs" }, h(ProfileImg, { uid: e.userId, field: "avatar", hash: e.from, className: "dmtt-pc-av", fallback: avatarImg(e.userId, e.from) }), h("span", { className: "dmtt-pc-arrow" }, "→"), h(ProfileImg, { uid: e.userId, field: "avatar", hash: e.to, className: "dmtt-pc-av", fallback: avatarImg(e.userId, e.to) })) : null,
      e.field === "banner" ? h("span", { className: "dmtt-pc-imgs" }, e.from ? h(ProfileImg, { uid: e.userId, field: "banner", hash: e.from, className: "dmtt-pc-banner", fallback: bannerImg(e.userId, e.from) }) : h("span", { className: "dmtt-pc-none" }, L("sem banner", "no banner")), h("span", { className: "dmtt-pc-arrow" }, "→"), e.to ? h(ProfileImg, { uid: e.userId, field: "banner", hash: e.to, className: "dmtt-pc-banner", fallback: bannerImg(e.userId, e.to) }) : h("span", { className: "dmtt-pc-none" }, L("sem banner", "no banner"))) : null,
      e.field === "bio" ? h("div", { className: "dmtt-quote" }, h("div", null, h("b", null, L("Antes: ", "Before: ")), e.from || "—"), h("div", null, h("b", null, L("Depois: ", "After: ")), e.to || "—")) : null,
      e.field === "status" ? h("div", { className: "dmtt-quote" }, (e.from || e.fromEmoji) ? h("div", null, h("b", null, L("Antes: ", "Before: ")), h(CsText, { text: e.from, emoji: e.fromEmoji, emojiId: e.fromEmojiId, animated: e.fromAnimated })) : null, h("div", null, h("b", null, L("Depois: ", "After: ")), (e.to || e.toEmoji) ? h(CsText, { text: e.to, emoji: e.toEmoji, emojiId: e.toEmojiId, animated: e.toAnimated }) : L("sem status", "no status"))) : null,
      e.field === "guildJoin" || e.field === "guildLeave" ? h(GuildPill, { id: e.guildId, name: e.guildName }) : null,
      e.field === "guildJoin" || e.field === "guildLeave" ? h(ServerFacts, { e }) : null,
      e.away ? h("span", { className: "dmtt-row-sub" }, L("Mudou enquanto seu Discord estava fechado", "Changed while your Discord was closed")) : null),
    h("span", { className: "dmtt-row-time", title: fmtDate(e.at) }, e.away ? L(`visto ${fmtAgo(e.at)}`, `noticed ${fmtAgo(e.at)}`) : fmtHM(e.at)));
}
function ProfileFeed({ userId }) {
  useBus(profileBus, vipBus);
  const seen = seenSnap(userId ? `vip:${userId}:profile` : "vipHist:profile");
  const list = getProfileLog().filter((e) => isVip(e.userId) && (!userId || e.userId === userId)).sort((a, b) => b.at - a.at);
  const watch = getProfileWatch();
  const watchName = watch && isVip(watch) ? nameOf(watch, getVipList()[watch] || {}) : null;
  return h(React.Fragment, null,
    !userId ? h(Group, { footer: (watchName ? L(`Nome, @ e foto são registrados pra todos os VIPs. Contas conectadas, bio, pronomes e banner só de ${watchName}, conferido a cada 15 minutos.`, `Name, username and avatar are logged for every VIP. Connected accounts, bio, pronouns and banner only for ${watchName}, checked every 15 minutes.`) : L("Nome, @ e foto são registrados pra todos os VIPs. Pra ver também contas conectadas, bio, pronomes e banner, ligue \"Monitorar perfil\" no perfil de um VIP.", "Name, username and avatar are logged for every VIP. To also see connected accounts, bio, pronouns and banner, turn on \"Watch profile\" on a VIP's page.")) + L(" Entradas e saídas de servidores em comum aparecem pros VIPs com esse aviso ligado.", " Joins and leaves of shared servers show up for VIPs with that alert on.") }) : null,
    list.length ? h(DayList, { items: list, getTime: (e) => e.at, render: (e, i) => h(Flash, { key: `${e.at}-${i}`, isNew: e.at > seen }, h(ProfileChangeRow, { e, isNew: false, showName: !userId })) })
      : h(Empty, { icon: "star", title: L("Nenhuma mudança de perfil ainda", "No profile changes yet") }));
}
function SnipeScreen({ channelId, tab: initialTab }) {
  useBus(vipBus, settingsBus, profileBus);
  const nav = useNav();
  const [tab, setTabRaw] = useNavState("tab", initialTab || safe(() => Data.load(k("feedTab"))) || "messages");
  const setTab = (v) => { setTabRaw(v); safe(() => Data.save(k("feedTab"), v)); };
  const vips = Object.keys(getVipList());
  if (!vips.length) {
    return h(React.Fragment, null, h(LargeTitle, { title: NAMES.snipe() }),
      h(Empty, { icon: "clock", title: L("Sem VIPs ainda", "No VIPs yet") }, L("Aqui aparece o que as pessoas da sua Lista VIP apagam ou editam, quando ficam online, ausentes ou offline, e quanto tempo ficam ativas.", "This is where you'll see what people on your VIP list delete or edit, when they go online, idle or offline, and how long they stay active.")),
      h(Group, null, h(NavRow, { icon: "star", color: "#ffcc00", title: L("Abrir Lista VIP", "Open VIP list"), onClick: () => nav.push({ type: "vip" }) })));
  }
  return h(SnipeTabs, { tab, setTab, channelId, vips });
}
function SnipeTabs({ tab, setTab, channelId, vips }) {
  useBus(seenBus, callBus, vipBus);
  const inCall = [...vipVoice.values()].some((v) => v && isVip(v.userId));
  const tabCount = useTabSeen({
    messages: { keys: ["vipHist:messages"], count: () => unseenVipMsgs(seenSnap("vipHist:messages")) },
    status: { keys: ["vipHist:status"], count: () => unseenStatus(seenSnap("vipHist:status")) },
    profile: { keys: ["vipHist:profile"], count: () => unseenProfile(seenSnap("vipHist:profile")) },
    calls: { keys: ["vipHist:calls"], count: () => unseenVoice(seenSnap("vipHist:calls")) },
    acts: { keys: ["vipHist:acts"], count: () => unseenActs(seenSnap("vipHist:acts")) },
    people: { keys: [] },
  }, tab);
  const opt = (v, label, total) => { const n = tabCount(v); return [v, label, n || total || null, !!n]; };
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.snipe(), subtitle: L("Tudo o que seus VIPs fizeram, no privado e nos servidores", "Everything your VIPs did, in DMs and servers") }),
    h(Segmented, { value: tab, onChange: setTab, options: [opt("messages", L("Mensagens", "Messages")), opt("status", "Status"), opt("profile", L("Perfil", "Profile")), [...opt("calls", "Calls"), inCall ? "live" : null], opt("acts", L("Atividade", "Activity")), ["people", L("Pessoas", "People"), vips.length]] }),
    tab === "messages" ? h(MessagesFeed, { channelId }) : tab === "status" ? h(StatusFeed) : tab === "profile" ? h(ProfileFeed, null) : tab === "calls" ? h(VoiceFeed) : tab === "acts" ? h(ActivityFeed) : h(VipPeopleList));
}

function onlineMs(id, events, from) {
  const pres = events.filter((e) => e.userId === id && e.type === "presence").sort((a, b) => a.at - b.at);
  let total = 0;
  let state = null; let since = from;
  const before = pres.filter((e) => e.at < from);
  if (before.length) state = before[before.length - 1].to;

  if (!state && !pres.some((e) => e.at >= from)) {
    const added = getVipList()[id]?.addedAt || 0;
    const cur = rawPresence(id)?.status;
    if (cur && cur !== "offline" && added) return seenMs(Math.max(from, added), Date.now());
    return 0;
  }
  for (const e of pres.filter((x) => x.at >= from)) {
    if (state && state !== "offline") total += seenMs(since, e.at);
    state = e.to; since = e.at;
  }
  const now = rawPresence(id)?.status || state;
  if (now && now !== "offline" && state && state !== "offline") total += seenMs(since, Date.now());
  return total;
}

const ICON_EYE = "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z";
const devKeyOf = (list) => [...new Set(list || [])].sort().join(",");
const RECONNECT_GAP = 10000;
const UPTIME_MERGE = 3 * 60000;
const GAP_MIN = 10 * 60000;
const getUptime = () => Data.load(k("uptime")) || [];
function markUptime() {
  if (!sameAccount()) return;
  const list = getUptime();
  const now = Date.now();
  if (list[0] && now - list[0][1] <= UPTIME_MERGE) list[0][1] = now;
  else list.unshift([now, now]);
  Data.save(k("uptime"), list.slice(0, 1500));
}
let uptimeBeat = null;
function startUptime() { clearInterval(uptimeBeat); safe(markUptime); uptimeBeat = setInterval(() => safe(markUptime), 60000); }
function stopUptime() { clearInterval(uptimeBeat); uptimeBeat = null; safe(markUptime); }
const foreignCache = new Map();
function readForeign(file) {
  const path = Files.inPlugins(`${file}.config.json`);
  const st = Files.stat(path);
  if (!st) return null;
  const c = foreignCache.get(path);
  if (c && c.at === st.at) return c.data;
  const data = safe(() => JSON.parse(require("fs").readFileSync(path, "utf8")));
  foreignCache.set(path, { at: st.at, data });
  return data;
}
const OTHER_SUFFIXES = ["", "_ptb", "_canary"];
function foreignEntries(base, prefix) {
  const own = `${base}${SUFFIX}`;
  const ownKey = `${prefix}_${myId()}`;
  const out = [];
  for (const suf of OTHER_SUFFIXES) {
    const file = readForeign(`${base}${suf}`);
    const data = file && GROUP_KEYS[base] ? file.data : file;
    if (!data) continue;
    for (const [key, val] of Object.entries(data)) {
      if (!key.startsWith(`${prefix}_`) || (`${base}${suf}` === own && key === ownKey)) continue;
      out.push(val);
    }
  }
  return out;
}
const mergeOn = () => !!getSettings().vipMergeOthers;
function presenceEventsFor(ids) {
  const want = new Set(ids);
  const own = loadVip().events.filter((e) => want.has(e.userId) && (e.type === "presence" || e.type === "invisible"));
  if (!mergeOn()) return own;
  const foreign = [];
  for (const list of foreignEntries("LurkVIPStatus", "events")) if (Array.isArray(list)) for (const e of list) if (e && want.has(e.userId) && (e.type === "presence" || e.type === "invisible")) foreign.push(e);
  if (!foreign.length) return own;
  const all = [...own, ...foreign].sort((a, b) => a.at - b.at);
  const lastTo = new Map(), lastInv = new Map(), out = [];
  for (const e of all) {
    if (e.type === "invisible") { const p = lastInv.get(e.userId); if (p != null && Math.abs(e.at - p) < 60000) continue; lastInv.set(e.userId, e.at); out.push(e); continue; }
    if (lastTo.get(e.userId) === e.to) continue;
    lastTo.set(e.userId, e.to);
    out.push(e);
  }
  return out.reverse();
}
function lurkGaps() {
  const lists = [getUptime()];
  if (mergeOn()) for (const base of ["LurkState", "Lurk"]) for (const l of foreignEntries(base, "uptime")) if (Array.isArray(l)) lists.push(l);
  const iv = lists.flat().filter((x) => Array.isArray(x) && x[1] >= x[0]).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [a, b] of iv) {
    const last = merged[merged.length - 1];
    if (last && a <= last[1] + UPTIME_MERGE) last[1] = Math.max(last[1], b);
    else merged.push([a, b]);
  }
  const gaps = [];
  for (let i = 1; i < merged.length; i++) if (merged[i][0] - merged[i - 1][1] >= GAP_MIN) gaps.push({ gap: true, start: merged[i - 1][1], end: merged[i][0] });
  return gaps;
}
let gapMemo = null;
function gapsNow() {
  if (!gapMemo || Date.now() - gapMemo.at > 20000) gapMemo = { at: Date.now(), list: lurkGaps() };
  return gapMemo.list;
}
function seenParts(from, to) {
  let parts = [[from, to]];
  for (const g of gapsNow()) {
    if (g.end <= from || g.start >= to) continue;
    parts = parts.flatMap(([a, b]) => (g.end <= a || g.start >= b ? [[a, b]] : [[a, g.start], [g.end, b]].filter(([x, y]) => y > x)));
  }
  return parts;
}
const seenMs = (from, to) => (to > from ? seenParts(from, to).reduce((n, [a, b]) => n + b - a, 0) : 0);
const DAY_SHIFT = 5 * 3600000;
const getDaily = () => Data.load(k("vipDaily")) || {};
function sessionSegments(ss, end) {
  const plat = (ss.plat || []).slice().sort((a, b) => a.at - b.at);
  if (!plat.length) return [[ss.start, end, "?"]];
  const segs = [];
  for (let i = 0; i < plat.length; i++) {
    const a = Math.max(ss.start, i === 0 ? ss.start : plat[i].at), b = Math.min(end, plat[i + 1]?.at ?? end);
    if (b > a) segs.push([a, b, devKeyOf(plat[i].devices) || "?"]);
  }
  return segs;
}
function updateDailySummary() {
  if (!sameAccount()) return;
  const all = getDaily();
  const ids = Object.keys(getVipList());
  const evs = presenceEventsFor(ids);
  let changed = false;
  for (const uid of ids) {
    const mine = evs.filter((e) => e.userId === uid && e.type === "presence");
    if (!mine.length) continue;
    const oldestDay = startOfDay(Math.min(...mine.map((e) => e.at)) - DAY_SHIFT) + DAY_SHIFT;
    const days = {};
    const dayOf = (t) => startOfDay(t - DAY_SHIFT) + DAY_SHIFT;
    const slot = (key) => (days[key] ||= { on: 0, first: null, last: null, n: 0, dev: {} });
    for (const ss of buildStatusSessions(mine)) {
      if (ss.invisOnly || ss.startUnknown) continue;
      const end = ss.live ? Date.now() : ss.endUnknown ? null : ss.end;
      if (end == null || end <= ss.start) continue;
      const d0 = slot(dayOf(ss.start));
      d0.n++;
      d0.first = d0.first == null ? ss.start - dayOf(ss.start) : Math.min(d0.first, ss.start - dayOf(ss.start));
      const d1 = slot(dayOf(end));
      d1.last = Math.max(d1.last || 0, end - dayOf(end));
      for (const [a, b, dev] of sessionSegments(ss, end).flatMap(([x, y, d]) => seenParts(x, y).map(([m, n]) => [m, n, d]))) {
        for (let t = a; t < b;) {
          const key = dayOf(t);
          const stop = Math.min(b, key + DAY);
          const d = slot(key);
          d.on += stop - t;
          d.dev[dev] = (d.dev[dev] || 0) + (stop - t);
          t = stop;
        }
      }
      if (ss.gaps) d0.on = Math.max(0, d0.on - ss.gaps);
    }
    const cur = all[uid] || {};
    for (const [key, d] of Object.entries(days)) {
      if (Number(key) === oldestDay && cur[key]) continue;
      const next = { on: Math.round(d.on / 1000), first: d.first == null ? null : Math.round(d.first / 1000), last: d.last == null ? null : Math.round(d.last / 1000), n: d.n, dev: Object.fromEntries(Object.entries(d.dev).map(([kk, v]) => [kk, Math.round(v / 1000)])) };
      if (JSON.stringify(cur[key]) !== JSON.stringify(next)) { cur[key] = next; changed = true; }
    }
    const keys = Object.keys(cur).sort((a, b) => Number(b) - Number(a));
    for (const kk of keys.slice(730)) { delete cur[kk]; changed = true; }
    all[uid] = cur;
  }
  if (changed) Data.save(k("vipDaily"), all);
}
let dailyBeat = null;
function startDaily() { clearInterval(dailyBeat); later(updateDailySummary, 40000); later(updateDays, 45000); dailyBeat = setInterval(() => { safe(updateDailySummary); safe(updateDays); }, 30 * 60000); }
function stopDaily() { clearInterval(dailyBeat); dailyBeat = null; }
function GapRow({ g }) {
  return h("div", { className: "dmtt-cell" },
    h("div", { className: "dmtt-row dmtt-gap", title: L("O Discord estava fechado nesse período, então o Lurk não viu o que aconteceu", "Discord was closed during this time, so Lurk didn't see what happened") },
      h("span", { className: "dmtt-gap-ic" }, h(SIcon, { d: "M2 2l20 20M10.6 6.1A9 9 0 0 1 21 12a9.5 9.5 0 0 1-1.7 2.6M6.6 6.6A9.5 9.5 0 0 0 3 12a9 9 0 0 0 9 6 9 9 0 0 0 5.4-1.6", size: 14 })),
      h("span", { className: "dmtt-gap-t" }, L("Lurk fechado", "Lurk closed")),
      h("span", { className: "dmtt-num dmtt-gap-h" }, `${fmtHM(g.start)} → ${fmtHM(g.end)}`),
      h("span", { className: "dmtt-num dmtt-gap-d" }, fmtDur(g.end - g.start))));
}
function buildStatusSessions(events) {
  const byUser = new Map();
  for (const e of events) (byUser.get(e.userId) || byUser.set(e.userId, []).get(e.userId)).push(e);
  const out = [];
  for (const [userId, list] of byUser) {
    const asc = list.slice().sort((a, b) => a.at - b.at);
    let cur = null;
    const loose = [];
    const finish = (endEv, opts = {}) => {
      cur.end = opts.end ?? endEv?.at ?? null;
      if (endEv) cur.events.push(endEv);
      if (endEv?.approx || opts.endUnknown) cur.endUnknown = true;
      delete cur.pendingEnd;
      out.push(cur);
      cur = null;
    };
    for (const e of asc) {
      if (e.type === "invisible") { (cur ? (cur.invis ||= []) : loose).push(e); continue; }
      if (e.type !== "presence") continue;
      if (e.to !== "offline") {
        if (cur?.pendingEnd) {
          const gap = e.at - cur.pendingEnd.at;
          if (gap <= RECONNECT_GAP && !cur.pendingEnd.approx && !e.approx) { cur.gaps = (cur.gaps || 0) + gap; (cur.reconnects ||= []).push({ at: cur.pendingEnd.at, ms: gap }); cur.pendingEnd = null; }
          else finish(cur.pendingEnd);
        } else if (cur && e.from === "offline") {
          finish(null, { end: cur.events[cur.events.length - 1]?.at || cur.start, endUnknown: true });
        }
        if (!cur) cur = { userId, start: e.at, startStatus: e.to, startApprox: !!e.approx, startUnknown: !!e.from && e.from !== "offline", end: null, events: [], plat: [], invis: null };
        cur.events.push(e);
        const devs = (e.devices || []).filter(Boolean);
        if (devs.length && devKeyOf(devs) !== devKeyOf(cur.plat[cur.plat.length - 1]?.devices)) cur.plat.push({ at: e.at, devices: devs });
        for (const c of e.devChanges || []) if (devKeyOf(c.devices) !== devKeyOf(cur.plat[cur.plat.length - 1]?.devices)) cur.plat.push({ at: c.at, devices: c.devices || [] });
      } else if (cur && !cur.pendingEnd) {
        cur.pendingEnd = e;
      } else {
        if (cur?.pendingEnd) finish(cur.pendingEnd);
        if (!e.from || e.from === "offline") continue;
        out.push({ userId, start: e.at, startStatus: e.from, startUnknown: true, end: e.at, endUnknown: !!e.approx, events: [e], plat: [], invis: null });
      }
    }
    if (cur?.pendingEnd) finish(cur.pendingEnd);
    if (cur) {
      const st = rawPresence(userId)?.status;
      cur.live = !!st && st !== "offline";
      cur.status = cur.live ? st : null;
      if (!cur.live) cur.endUnknown = true;
      out.push(cur);
    }
    for (const e of loose) out.push({ userId, start: e.at, invisOnly: e });
  }
  return out.sort((a, b) => b.start - a.start);
}
function PlatformChips({ plat, live }) {
  if (!plat.length) return null;
  const chip = (p, i, cur) => h("span", { key: `${p.at}-${i}`, className: `dmtt-ss-pc ${cur ? "is-cur" : ""}`, title: `${fmtDevices(p.devices)} ${L("desde", "since")} ${fmtHM(p.at)}` },
    p.devices.filter((d) => DEVICE_ICON[d]).map((d) => h(SIcon, { key: d, d: DEVICE_ICON[d], size: 12 })),
    plat.length === 1 ? h("span", null, fmtDevices(p.devices)) : h("span", { className: "dmtt-ss-h dmtt-num" }, fmtHM(p.at)));
  const sepOf = (a, b) => (b.devices.every((d) => !a.devices.includes(d)) ? "›" : b.devices.length > a.devices.length ? "+" : "›");
  const last = plat.length - 1;
  const items = [];
  if (plat.length > 3) {
    items.push(chip(plat[0], 0, false), h("span", { key: "s1", className: "dmtt-ss-sep" }, "›"), h("span", { key: "more", className: "dmtt-ss-more", title: plat.slice(1, last).map((p) => `${fmtHM(p.at)} ${fmtDevices(p.devices)}`).join("\n") }, `+${plat.length - 2}`), h("span", { key: "s2", className: "dmtt-ss-sep" }, "›"), chip(plat[last], last, live));
  } else {
    plat.forEach((p, i) => { if (i) items.push(h("span", { key: `sep${i}`, className: "dmtt-ss-sep" }, sepOf(plat[i - 1], p))); items.push(chip(p, i, live && i === last)); });
  }
  return items;
}
function StatusSessionRow({ ss, name }) {
  const [open, setOpen] = React.useState(false);
  const nav = useNav();
  if (ss.invisOnly) {
    return h("button", { className: "dmtt-row dmtt-ss", onClick: () => nav.push({ type: "vipPerson", userId: ss.userId }) },
      h("span", { className: "dmtt-ss-av" }, h(Avatar, { userId: ss.userId, size: 32 })),
      h("span", { className: "dmtt-ss-main" },
        h("span", { className: "dmtt-ss-l1" }, h("b", null, name), h("span", { className: "dmtt-num" }, fmtHM(ss.start))),
        h("span", { className: "dmtt-ss-l2" }, h("span", { className: "dmtt-ss-tag" }, h(SIcon, { d: ICON_EYE, size: 11 }), L("visto invisível", "seen invisible")), h("span", { className: "dmtt-ss-dim" }, invisViaText(ss.invisOnly, false)))),
      h("span", { className: "dmtt-ss-dur" }));
  }
  const end = ss.live ? Date.now() : ss.end;
  const known = end && !ss.startUnknown && !ss.endUnknown;
  const blind = known ? end - ss.start - seenMs(ss.start, end) : 0;
  const dur = known ? Math.max(0, end - ss.start - blind - (ss.gaps || 0)) : null;
  const atLeast = (ss.startApprox || blind > 0) && dur != null;
  return h("div", { className: `dmtt-cell ${open ? "is-open" : ""}` },
    h("button", { className: "dmtt-row dmtt-ss", onClick: () => setOpen(!open) },
      h("span", { className: "dmtt-ss-av" }, h(Avatar, { userId: ss.userId, size: 32, status: ss.live ? ss.status || "online" : "offline" })),
      h("span", { className: "dmtt-ss-main" },
        h("span", { className: "dmtt-ss-l1" },
          h("b", null, name),
          h("span", { className: `dmtt-tl-dot dmtt-ss-st dmtt-dot-${ss.startStatus || "online"}`, title: STATUS_PT[ss.startStatus] }),
          ss.startUnknown ? h("span", { className: "dmtt-ss-dim", title: L("Ficou online enquanto o Lurk estava fechado", "Came online while Lurk was closed") }, "?")
            : h("span", { className: "dmtt-num", title: ss.startApprox ? L("Já estava online quando o Lurk abriu", "Was already online when Lurk opened") : undefined }, `${ss.startApprox ? "~" : ""}${fmtHM(ss.start)}`),
          h("span", { className: "dmtt-ss-arrow" }, "→"),
          ss.live ? h("span", { className: "dmtt-ss-now" }, L("agora", "now"))
            : ss.end && ss.endUnknown && !ss.startUnknown ? h("span", { className: "dmtt-ss-dim", title: L(`Saiu enquanto o Lurk estava fechado, depois de ${fmtHM(ss.end)}`, `Left while Lurk was closed, after ${fmtHM(ss.end)}`) }, "?")
            : ss.end ? h(React.Fragment, null, h("span", { className: "dmtt-tl-dot dmtt-ss-st dmtt-dot-offline", title: STATUS_PT.offline }), h("span", { className: "dmtt-num" }, fmtHM(ss.end)))
            : h("span", { className: "dmtt-ss-dim" }, "?")),
        h("span", { className: "dmtt-ss-l2" },
          h(PlatformChips, { plat: ss.plat, live: ss.live }),
          ss.invis?.length ? h("span", { className: "dmtt-ss-tag" }, h(SIcon, { d: ICON_EYE, size: 11 }), ss.invis.length > 1 ? L(`invisível ${ss.invis.length}x`, `invisible ${ss.invis.length}x`) : L("invisível", "invisible")) : null)),
      h("span", { className: `dmtt-ss-dur ${ss.live ? "is-live" : ""}` },
        h("span", { className: "dmtt-ss-v dmtt-num", title: dur == null ? L("O Lurk estava fechado em parte dessa sessão, então o tempo exato é desconhecido", "Lurk was closed during part of this session, so the exact time is unknown") : blind > 0 ? L(`Pelo menos isso: o Lurk ficou fechado por ${fmtDur(blind)} nesse meio`, `At least this: Lurk was closed for ${fmtDur(blind)} in between`) : atLeast ? L("Pelo menos isso: já estava online quando o Lurk abriu", "At least this: already online when Lurk opened") : ss.reconnects?.length ? L(`Inclui ${ss.reconnects.length} reconexão(ões) rápida(s), descontadas`, `Includes ${ss.reconnects.length} quick reconnect(s), subtracted`) : undefined }, dur != null ? `${atLeast ? "≥" : ""}${ss.live ? fmtDur(dur) : fmtDurSec(dur)}` : "?"),
        h("span", { className: "dmtt-ss-c" }, L("online", "online")))),
    open ? h("div", { className: "dmtt-ss-detail" },
      [...ss.events.map((e) => ({ at: e.at, text: PRESENCE_VERB[e.to] || e.to, status: e.to, devs: e.to !== "offline" ? e.devices : null })),
        ...ss.plat.slice(1).map((p) => ({ at: p.at, text: L(`Passou a usar ${fmtDevices(p.devices)}`, `Now on ${fmtDevices(p.devices)}`), devs: p.devices, color: "#a5b0ff" })),
        ...(ss.invis || []).map((e) => ({ at: e.at, text: L("Visto invisível", "Seen invisible"), color: "#949ba4" })),
        ...(ss.reconnects || []).map((r) => ({ at: r.at, text: L(`Reconectou em ${Math.max(1, Math.round(r.ms / 1000))}s`, `Reconnected in ${Math.max(1, Math.round(r.ms / 1000))}s`), color: "#949ba4" }))]
        .sort((a, b) => a.at - b.at)
        .map((x, i) => h("div", { key: i, className: "dmtt-ss-ev" }, h("span", { className: "dmtt-num dmtt-ss-dim" }, fmtHM(x.at)), x.status ? h("span", { className: `dmtt-tl-dot dmtt-ss-st dmtt-dot-${x.status}` }) : h("span", { className: "dmtt-ss-k", style: { background: x.color } }), h("span", null, x.text), x.devs?.length ? h(Devices, { devices: x.devs, size: 12 }) : null)),
      h("button", { className: "dmtt-link", onClick: () => nav.push({ type: "vipPerson", userId: ss.userId }) }, L("Abrir perfil no Lurk", "Open in Lurk"))) : null);
}
function StatusFeed() {
  useBus(vipBus);
  useTicker(60000);
  const list = getVipList();
  const ids = Object.keys(list);
  const [who, setWho] = useNavState("statusWho", "all");
  const [limit, setLimit] = React.useState(60);
  const events = presenceEventsFor(who === "all" ? ids : [who]);
  const sessions = buildStatusSessions(events);
  const shown = sessions.slice(0, limit);
  const oldest = shown.length ? shown[shown.length - 1].start : Date.now();
  const items = [...shown, ...lurkGaps().filter((g) => g.end >= oldest)].sort((a, b) => b.start - a.start);
  const filter = ids.length <= 4
    ? h(Chips, { label: L("Pessoa", "Person"), value: who, onChange: setWho, options: [["all", L("Todos", "Everyone")], ...ids.map((id) => [id, nameOf(id, list[id])])] })
    : h("div", { className: "dmtt-row2" }, h("select", { className: "dmtt-select dmtt-select-wide", value: who, onChange: (e) => setWho(e.target.value) },
        h("option", { value: "all" }, L("Todos os VIPs", "All VIPs")), ids.map((id) => h("option", { key: id, value: id }, nameOf(id, list[id])))));
  return h(React.Fragment, null,
    filter,
    sessions.length ? h(DayList, { items, getTime: (x) => x.start, render: (x) => x.gap ? h(GapRow, { key: `gap-${x.start}`, g: x }) : h(Flash, { key: `${x.userId}-${x.start}`, isNew: Math.max(x.start, x.end || 0) > seenSnap("vipHist:status") }, h(StatusSessionRow, { ss: x, name: nameOf(x.userId, list[x.userId] || {}) })) })
      : h(Empty, { icon: "sparkle", title: L("Sem mudanças de status ainda", "No status changes yet") }, L("Aparecem aqui quando os VIPs ficarem online.", "Shows up when VIPs come online.")),
    sessions.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 60) }, L("Mostrar mais", "Show more")) : null);
}

function VipPeopleList() {
  useBus(vipBus);
  useTicker(60000);
  const nav = useNav();
  const list = getVipList();
  const d = loadVip();
  const today = startOfDay(Date.now());
  const ids = Object.keys(list).sort((a, b) => onlineMs(b, d.events, today) - onlineMs(a, d.events, today));
  return h(React.Fragment, null,
    h(Group, { footer: L("O tempo online de hoje aparece à direita quando a pessoa ficou online desde a meia-noite (contado enquanto o Discord e o Lurk estavam abertos). Toque numa pessoa pra ver o histórico completo.", "Today's time online shows on the right when the person was online since midnight (counted while Discord and Lurk were open). Tap a person for their full history.") },
      ids.map((id) => {
        const { p, friend, status } = vipStatusNow(id);
        const ms = onlineMs(id, d.events, today);
        const lastOff = d.events.find((e) => e.userId === id && e.type === "presence" && e.to === "offline");
        const lv = vipVoice.get(id);
        const changes = d.messages.filter((m) => m.userId === id && (m.deletedAt || m.edits?.length)).length;
        const now = lv ? h("span", { className: "dmtt-live-inline" }, L("Em call agora", "In a call now"))
          : p && p.status !== "offline" ? h(StatusWithDevices, { text: L(`${STATUS_PT[p.status]} agora`, `${STATUS_PT[p.status]} now`), devices: p.devices })
          : invisibleAt(id) ? (() => { const t = fmtSeen({ kind: "invisible", at: invisibleAt(id) }); return t.charAt(0).toUpperCase() + t.slice(1); })()
          : lastOff ? L(`Visto por último ${relTime(lastOff.at)}`, `Last seen ${relTime(lastOff.at)}`)
          : friend ? "Offline" : L("Sem status (não é amigo)", "No status (not a friend)");
        return h("button", { key: id, className: "dmtt-row", onClick: () => nav.push({ type: "vipPerson", userId: id }) },
          h(Avatar, { userId: id, status, size: 36 }),
          h("span", { className: "dmtt-row-main" },
            h("span", { className: "dmtt-row-title" }, nameOf(id, list[id])),
            h("span", { className: "dmtt-row-sub" }, joinNodes([now, changes ? L(`${changes} apagadas/editadas`, `${changes} deleted/edited`) : null]))),
          ms >= 60000 ? h("span", { className: "dmtt-row-side" },
            h("span", { className: "dmtt-row-detail dmtt-num" }, fmtDur(ms)),
            h("span", { className: "dmtt-row-time" }, L("online hoje", "online today"))) : null,
          h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })));
      })));
}

const msgBody = (m) => {
  const current = m.edits?.length ? m.edits[m.edits.length - 1].content : m.content;
  return current || (m.attachments?.length ? "" : m.stickers?.length ? L(`[figurinha: ${m.stickers.join(", ")}]`, `[sticker: ${m.stickers.join(", ")}]`) : NO_TEXT());
};
const msgHaystack = (m) => normalize([m.content, ...(m.edits || []).map((e) => e.content), nameOf(m.userId, getVipList()[m.userId] || {}), usernameOf(m.userId) || "", m.channelName || "", m.guildName || "", ...(m.attachments || []).map((a) => a.name)].join(" "));
function useArchiveMessages(entries, enabled) {
  const [state, setState] = React.useState({ loading: false, list: [], failed: 0 });
  const key = entries.map((e) => e.file).join("|");
  React.useEffect(() => {
    if (!enabled || !entries.length) { setState({ loading: false, list: [], failed: 0 }); return; }
    let alive = true;
    setState((st) => ({ ...st, loading: true }));
    Promise.allSettled(entries.map((e) => readArchive(e))).then((res) => {
      if (!alive) return;
      setState({ loading: false, list: res.flatMap((r) => (r.status === "fulfilled" ? r.value : [])), failed: res.filter((r) => r.status === "rejected").length });
    });
    return () => { alive = false; };
  }, [key, enabled]);
  return state;
}
function MessageResults({ list, limit, setLimit, emptyTitle }) {
  return h(React.Fragment, null,
    list.length ? h(DayList, { items: list.slice(0, limit), getTime: (m) => m.createdAt, render: (m) => h(MessageEntry, { key: m.id, m, body: msgBody(m), edited: m.edits?.length > 0, who: true }) })
      : h(Empty, { icon: "search", title: emptyTitle }),
    list.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 50) }, L("Mostrar mais", "Show more")) : null);
}
function ShortcutRow() {
  useBus(settingsBus);
  const [rec, setRec] = React.useState(false);
  React.useEffect(() => () => { recordingShortcut = null; }, []);
  const start = () => {
    setRec(true);
    recordingShortcut = (combo) => {
      recordingShortcut = null;
      setRec(false);
      if (combo === "Escape") return;
      if (!/(Ctrl|Alt|Meta)\+/.test(combo)) { toast(L("Use uma combinação com Ctrl ou Alt.", "Use a combination with Ctrl or Alt."), { type: "warning" }); return; }
      setSetting("discreetKey", combo);
    };
  };
  return h(Group, { header: L("Atalho", "Shortcut"), footer: L("Liga e desliga o modo discreto de qualquer lugar do Discord. Clique e aperte a nova combinação (Esc cancela).", "Turns discreet mode on and off from anywhere in Discord. Click, then press the new combination (Esc cancels).") },
    h("div", { className: "dmtt-row" },
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Ligar/desligar", "Toggle"))),
      h("button", { className: `dmtt-kbd ${rec ? "is-rec" : ""}`, onClick: start }, rec ? L("Aperte as teclas…", "Press keys…") : getSettings().discreetKey),
      getSettings().discreetKey !== DEFAULTS.discreetKey && !rec ? h("button", { className: "dmtt-link", onClick: () => setSetting("discreetKey", DEFAULTS.discreetKey) }, L("Padrão", "Default")) : null));
}
function StorageArchiveLink() {
  useBus(archiveBus);
  const nav = useNav();
  return h(Group, null, h(NavRow, { icon: "archive", color: "#8e8e93", title: L("Mensagens antigas", "Old messages"), detail: String(getArchives().length), onClick: () => nav.push({ type: "archives" }) }));
}
function ArchivesScreen() {
  useBus(archiveBus);
  const nav = useNav();
  const list = getArchives();
  const total = list.reduce((n, a) => n + (a.bytes || 0), 0);
  const max = limitOf("vipMaxMessages", 200);
  return h(React.Fragment, null,
    h(LargeTitle, { title: L("Mensagens antigas", "Old messages"), subtitle: list.length ? L(`${list.length} ${plural(list.length, "arquivo", "arquivos")} · ${fmtBytes(total)}`, `${list.length} ${plural(list.length, "archive", "archives")} · ${fmtBytes(total)}`) : null }),
    list.length
      ? h(Group, { footer: L(`Ficam na pasta ${ARCHIVE_DIR}, dentro da pasta de plugins. Nada é apagado sozinho.`, `Saved in the ${ARCHIVE_DIR} folder, inside your plugins folder. Nothing is deleted automatically.`) },
          list.map((a) => h(NavRow, { key: a.file, icon: "archive", color: "#8e8e93", title: archivePeriod(a), subtitle: L(`${a.count} mensagens · ${fmtBytes(a.bytes || 0)}`, `${a.count} messages · ${fmtBytes(a.bytes || 0)}`), onClick: () => nav.push({ type: "archiveBlock", file: a.file }) })))
      : h(Empty, { icon: "archive", title: L("Nenhuma mensagem arquivada ainda", "No archived messages yet") }, L(`Quando as mensagens dos VIPs passarem de ${max}, as mais antigas vêm pra cá em vez de serem apagadas.`, `When VIP messages go over ${max}, the oldest ones move here instead of being deleted.`)));
}
function ArchiveBlockScreen({ file }) {
  useBus(archiveBus);
  const nav = useNav();
  const entry = getArchives().find((a) => a.file === file);
  const entries = React.useMemo(() => (entry ? [entry] : []), [file, !!entry]);
  const { loading, list, failed } = useArchiveMessages(entries, true);
  const [q, setQ] = React.useState("");
  const [who, setWho] = React.useState("all");
  const [limit, setLimit] = React.useState(50);
  if (!entry) return h(Empty, { icon: "archive", title: L("Arquivo não encontrado", "Archive not found") });
  const people = [...new Set(list.map((m) => m.userId))];
  const query = normalize(q.trim());
  let shown = [...list].sort((a, b) => b.createdAt - a.createdAt);
  if (who !== "all") shown = shown.filter((m) => m.userId === who);
  if (query) shown = shown.filter((m) => msgHaystack(m).includes(query));
  return h(React.Fragment, null,
    h(LargeTitle, { title: archivePeriod(entry), subtitle: L(`${entry.count} mensagens · ${fmtBytes(entry.bytes || 0)}`, `${entry.count} messages · ${fmtBytes(entry.bytes || 0)}`) }),
    h(Search, { value: q, onChange: (v) => { setQ(v); setLimit(50); }, placeholder: L("Buscar texto, pessoa ou canal", "Search text, person or channel") }),
    people.length > 1 ? h("div", { className: "dmtt-row2" }, h("select", { className: "dmtt-select", value: who, onChange: (e) => { setWho(e.target.value); setLimit(50); } },
      h("option", { value: "all" }, L("Todas as pessoas", "Everyone")),
      people.map((id) => h("option", { key: id, value: id }, nameOf(id, getVipList()[id] || {}))))) : null,
    loading ? h(Empty, { icon: "archive", title: L("Abrindo arquivo…", "Opening archive…") })
      : failed ? h(Empty, { icon: "archive", title: L("Não foi possível abrir este arquivo", "Couldn't open this archive") }, L(`Ele pode ter sido movido ou apagado da pasta ${ARCHIVE_DIR}.`, `It may have been moved or deleted from the ${ARCHIVE_DIR} folder.`))
      : h(MessageResults, { list: shown, limit, setLimit, emptyTitle: L("Nenhuma mensagem encontrada", "No messages found") }),
    h(Group, null, h(NavRow, { title: L("Apagar este arquivo", "Delete this archive"), danger: true, onClick: () => confirmDanger(L("Apagar arquivo", "Delete archive"), L(`As ${entry.count} mensagens de ${archivePeriod(entry)} serão apagadas do seu computador. Essa ação não pode ser desfeita.`, `The ${entry.count} messages from ${archivePeriod(entry)} will be deleted from your computer. This can't be undone.`), () => { deleteArchive(entry); nav.pop(); }) })));
}
function MessagesFeed({ channelId }) {
  useBus(vipBus, settingsBus, archiveBus);
  const nav = useNav();
  const [q, setQ] = useNavState("feedQ", "");
  const [inArchive, setInArchive] = React.useState(false);
  const [qLimit, setQLimit] = React.useState(50);
  const archives = getArchives();
  const query = normalize(q.trim());
  const arch = useArchiveMessages(archives, !!query && inArchive);
  const seenBefore = seenSnap("vipHist:messages");
  const all = vipAllItems();
  const here = channelId ? all.filter((m) => m.channelId === channelId) : [];
  const [where, setWhere] = useNavState("where", here.length ? "here" : "all");
  const [kind, setKind] = useNavState("kind", "all");
  const [limit, setLimit] = React.useState(40);
  const vips = Object.keys(getVipList()).length;
  if (!vips) return null;
  if (!getSettings().vipRecordMessages) {
    return h(React.Fragment, null,
      h(Group, { footer: L("Pra ver o que os VIPs apagam e editam, o registro de mensagens precisa estar ligado.", "To see what VIPs delete and edit, message logging needs to be on.") },
        h(NavRow, { icon: "star", color: "#ffcc00", title: L("Ligar registro de mensagens", "Turn on message logging"), onClick: () => nav.push({ type: "settingsPage", id: "vip" }) })));
  }
  const ch = channelId ? ChannelStore?.getChannel?.(channelId) : null;
  const hereLabel = ch ? (ch.guild_id ? `#${ch.name}` : ch.type === 3 ? channelLabel(ch) : L("Esta conversa", "This chat")) : null;
  const searchBar = h(React.Fragment, null,
    h(Search, { value: q, onChange: (v) => { setQ(v); setQLimit(50); }, placeholder: L("Buscar nas mensagens dos VIPs", "Search VIP messages") }),
    query && archives.length ? h(Group, null, h("div", { className: "dmtt-row" },
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L(`Buscar também nas mensagens antigas (${archives.length} ${plural(archives.length, "arquivo", "arquivos")})`, `Also search old messages (${archives.length} ${plural(archives.length, "archive", "archives")})`))),
      h(Switch, { checked: inArchive, onChange: setInArchive, label: L("Mensagens antigas", "Old messages") }))) : null);
  if (query) {
    const ids = new Set();
    const found = [];
    for (const m of [...loadVip().messages, ...(inArchive ? arch.list : [])]) {
      if (ids.has(m.id) || !msgHaystack(m).includes(query)) continue;
      ids.add(m.id); found.push(m);
    }
    found.sort((a, b) => b.createdAt - a.createdAt);
    return h(React.Fragment, null, searchBar,
      inArchive && arch.loading ? h(Empty, { icon: "archive", title: L("Procurando nas mensagens antigas…", "Searching old messages…") })
        : h(MessageResults, { list: found, limit: qLimit, setLimit: setQLimit, emptyTitle: L("Nenhuma mensagem encontrada", "No messages found") }));
  }
  let list = where === "here" ? here : all;
  const nDel = list.filter((m) => m.deletedAt).length;
  const nEd = list.filter((m) => m.edits?.length).length;
  const nSent = list.filter((m) => m.watched).length;
  const nReact = list.filter((m) => m.kind === "reaction").length;
  if (kind === "reactions") list = list.filter((m) => m.kind === "reaction");
  if (kind === "deleted") list = list.filter((m) => m.deletedAt);
  if (kind === "edited") list = list.filter((m) => m.edits?.length);
  if (kind === "sent") list = list.filter((m) => m.watched);
  return h(React.Fragment, null,
    searchBar,
    h(Group, null, h(NavRow, { icon: "archive", color: "#8e8e93", title: L("Mensagens antigas", "Old messages"), detail: archives.length ? `${archives.length}` : L("Nenhuma", "None"), onClick: () => nav.push({ type: "archives" }) })),
    here.length ? h(Chips, { label: L("Onde", "Where"), value: where, onChange: setWhere, options: [["here", hereLabel, here.length], ["all", L("Todos os lugares", "Everywhere"), all.length]] }) : null,
    h(Chips, { label: L("Filtrar", "Filter"), value: kind, onChange: (v) => { setKind(v); setLimit(40); }, options: [["all", L("Tudo", "All")], ["deleted", L("Apagadas", "Deleted"), nDel], ["edited", L("Editadas", "Edited"), nEd], ["reactions", L("Reações", "Reactions"), nReact], ...(nSent ? [["sent", L("Enviadas", "Sent"), nSent]] : [])] }),
    list.length ? h(DayList, { items: list.slice(0, limit), getTime: activityAt, render: (m) => h(Flash, { key: m.id, isNew: isFeedItem(m) && activityAt(m) > seenBefore }, m.kind === "reaction" ? h(ReactionCard, { r: m, showPlace: where === "all" }) : h(ChangeCard, { m, isNew: false, showPlace: where === "all" })) })
      : h(Empty, { icon: "clock", title: L("Nada por aqui", "Nothing here") }, kind === "all" ? L("Quando um VIP mandar, editar ou apagar uma mensagem, aparece aqui.", "When a VIP sends, edits or deletes a message, it shows up here.") : L("Quando um VIP apagar ou editar uma mensagem, aparece aqui.", "When a VIP deletes or edits a message, it shows up here.")),
    list.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 40) }, L("Mostrar mais", "Show more")) : null);
}
function ReactionCard({ r, showPlace }) {
  const nav = useNav();
  const removed = !!r.removedAt;
  const target = r.targetId === myId() ? L("na sua mensagem", "on your message") : r.targetName ? L(`na mensagem de ${r.targetName}`, `on ${r.targetName}'s message`) : L("numa mensagem", "on a message");
  return h(MessageCard, {
    avatar: h("button", { className: "dmtt-avbtn", title: L("Ver perfil VIP", "Open VIP profile"), onClick: () => nav.push({ type: "vipPerson", userId: r.userId }) }, h(Avatar, { userId: r.userId, size: 32 })),
    name: nameOf(r.userId, getVipList()[r.userId] || {}),
    action: removed ? L("reagiu e tirou", "reacted, then removed it") : L("reagiu", "reacted"),
    meta: h(React.Fragment, null,
      showPlace ? h("span", { className: "dmtt-meta-line" }, placeLabel(r)) : null,
      removed ? h("span", { className: "dmtt-meta-line" }, joinNodes([L(`reagiu ${fmtDM(r.at)}`, `reacted ${fmtDM(r.at)}`), L(`tirou ${fmtDM(r.removedAt)}`, `removed ${fmtDM(r.removedAt)}`), L(`ficou ${fmtDur(r.removedAt - r.at)}`, `stayed ${fmtDur(r.removedAt - r.at)}`)].map((t, i) => h("span", { key: i, className: "dmtt-nowrap" }, t)))) : null),
    time: fmtHM(r.removedAt || r.at),
    body: h("span", { className: `dmtt-react-big${removed ? " is-removed" : ""}` }, h(EmojiView, { e: r.emoji })),
    extra: h("div", { className: "dmtt-quote" }, h("div", null, h("b", null, `${target[0].toUpperCase()}${target.slice(1)}`)), r.snippet ? h("div", null, r.snippet) : null),
    onJump: () => jumpTo(r.guildId, r.channelId, r.messageId),
  });
}
function ChangeCard({ m, isNew, showPlace }) {
  const [open, setOpen] = React.useState(false);
  const nav = useNav();
  const edits = m.edits || [];
  const deleted = !!m.deletedAt;
  const current = edits.length ? edits[edits.length - 1].content : m.content;
  const body = current || (m.attachments?.length ? null : NO_TEXT());
  const action = deleted ? (edits.length ? L("editou e depois apagou", "edited, then deleted") : L("apagou", "deleted")) : !edits.length ? L("mandou mensagem", "sent a message") : L(`editou ${edits.length > 1 ? `${edits.length}×` : ""}`, `edited${edits.length > 1 ? ` ${edits.length}×` : ""}`);
  const place = m.guildId ? [`#${m.channelName || L("canal", "channel")}`, m.guildName].filter(Boolean).join(" · ") : m.channelName ? L(`Grupo ${m.channelName}`, `Group ${m.channelName}`) : L("Privado", "DM");
  return h(MessageCard, {
    avatar: h("button", { className: "dmtt-avbtn", title: L("Ver perfil VIP", "Open VIP profile"), onClick: () => nav.push({ type: "vipPerson", userId: m.userId }) }, h(Avatar, { userId: m.userId, size: 32 })),
    name: h("span", null, isNew ? h("span", { className: "dmtt-newdot", title: L("Novo", "New") }) : null, nameOf(m.userId, getVipList()[m.userId] || {})),
    action,
    meta: h(React.Fragment, null,
      showPlace ? h("span", { className: "dmtt-meta-line" }, place) : null,
      deleted || edits.length ? h("span", { className: "dmtt-meta-line" }, joinNodes([
        L(`enviada ${fmtDM(m.createdAt)}`, `sent ${fmtDM(m.createdAt)}`),
        !deleted && edits.length ? L(`editada ${fmtDM(edits[edits.length - 1].at)}`, `edited ${fmtDM(edits[edits.length - 1].at)}`) : null,
        deleted ? L(`apagada ${fmtDM(m.deletedAt)}`, `deleted ${fmtDM(m.deletedAt)}`) : null,
        deleted ? L(`ficou ${fmtDur(m.deletedAt - m.createdAt)} no ar`, `up for ${fmtDur(m.deletedAt - m.createdAt)}`) : null,
      ].filter(Boolean).map((t, i) => h("span", { key: i, className: "dmtt-nowrap" }, t)))) : null),
    time: fmtHM(m.createdAt),
    body, bodyTone: deleted ? "deleted" : null,
    extra: h(React.Fragment, null, h(MediaStrip, { m }), edits.length ? h(React.Fragment, null,
      h("button", { className: "dmtt-link", onClick: () => setOpen(!open) }, open ? L("Esconder versões", "Hide versions") : L(`Ver ${edits.length + 1} versões`, `See ${edits.length + 1} versions`)),
      open ? h(VersionTimeline, { m }) : null) : null),
    onJump: deleted ? null : () => jumpTo(m.guildId, m.channelId, m.id),
  });
}

function vipStatusNow(id) {
  const p = rawPresence(id);
  const friend = isFriendOf(id);
  const st = effectiveStatus(p, friend);
  return { p, friend, status: st === "offline" && !friend ? "unknown" : st };
}
const lastPresenceEvent = (id, events) => events.find((e) => e.userId === id && e.type === "presence");

function VipAddById({ onAdded }) {
  const [value, setValue] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [msg, setMsg] = React.useState(null);
  const submit = async () => {
    if (!value.trim() || busy) return;
    setBusy(true); setMsg(null);
    const r = await addVipById(value);
    setBusy(false);
    if (r.ok) { setValue(""); setMsg({ ok: true, text: L(`${r.name} entrou na Lista VIP.`, `${r.name} was added to your VIP list.`) }); onAdded?.(r.id); }
    else setMsg({ ok: false, text: r.msg });
  };
  return h(Group, { header: L("Adicionar por ID", "Add by ID"), footer: msg ? null : L("Cole o ID do Discord da pessoa (Configurações › Avançado › Modo desenvolvedor, depois botão direito › Copiar ID). Também aceita menção ou link do perfil.", "Paste the person's Discord ID (Settings › Advanced › Developer Mode, then right-click › Copy User ID). A mention or profile link works too.") },
    h("div", { className: "dmtt-row dmtt-addid" },
      h("input", { className: "dmtt-text", value, placeholder: L("ID do Discord", "Discord user ID"), onChange: (e) => { setValue(e.target.value); setMsg(null); }, onKeyDown: (e) => { if (e.key === "Enter") submit(); } }),
      h("button", { className: "dmtt-btn-primary", disabled: busy || !value.trim(), onClick: submit }, busy ? L("Buscando…", "Looking up…") : L("Adicionar", "Add"))),
    msg ? h("div", { className: `dmtt-row dmtt-addid-msg ${msg.ok ? "is-ok" : "is-err"}` }, msg.text) : null);
}

function VipScreen() {
  useBus(vipBus);
  useTicker(30000);
  const nav = useNav();
  const [q, setQ] = React.useState("");
  const list = getVipList();
  const d = loadVip();
  const all = Object.keys(list);
  if (!all.length) {
    return h(React.Fragment, null, h(LargeTitle, { title: NAMES.vip() }),
      h(Empty, { icon: "star", title: L("Sua Lista VIP está vazia", "Your VIP list is empty") }, L("Adicione pelo ID abaixo ou pelo botão direito em alguém › Lista VIP. Você passa a ver status, calls e o que a pessoa manda, edita e apaga.", "Add someone by ID below or right-click a person › VIP list. You'll see their status, calls and what they send, edit and delete.")),
      h(VipAddById, { onAdded: (id) => nav.push({ type: "vipPerson", userId: id }) }),
      h(RemovedVips));
  }
  let ids = all;
  if (q.trim()) { const s = q.trim().toLowerCase(); ids = ids.filter((id) => [nameOf(id, list[id]), usernameOf(id), id].some((v) => v && String(v).toLowerCase().includes(s))); }
  const rank = (id) => (vipVoice.has(id) ? 0 : (rawPresence(id)?.status || "offline") !== "offline" ? 1 : 2);
  const lastAt = (id) => d.events.find((e) => e.userId === id)?.at || 0;
  ids.sort((a, b) => rank(a) - rank(b) || lastAt(b) - lastAt(a));
  const online = all.filter((id) => rank(id) < 2).length;
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.vip(), subtitle: L(`${online} de ${all.length} online`, `${online} of ${all.length} online`) }),
    all.length > 6 ? h(Search, { value: q, onChange: setQ }) : null,
    h(Group, null, ids.map((id) => {
      const { p, friend, status } = vipStatusNow(id);
      const last = lastPresenceEvent(id, d.events);
      const lv = vipVoice.get(id);
      const deleted = d.messages.filter((m) => m.userId === id && m.deletedAt).length;
      let sub;
      if (lv) sub = [h("span", { className: "dmtt-live-inline" }, L(`Em call · ${lv.guildId ? `#${lv.channelName || "canal"}` : "privado"}`, `In a call · ${lv.guildId ? `#${lv.channelName || "channel"}` : "DM"}`))];
      else if (p && p.status !== "offline") sub = [h(StatusWithDevices, { text: STATUS_PT[p.status], devices: p.devices }), last && last.to === p.status ? L(`há ${fmtDur(Date.now() - last.at)}`, `for ${fmtDur(Date.now() - last.at)}`) : null];
      else if (invisibleAt(id)) sub = [(() => { const t = fmtSeen({ kind: "invisible", at: invisibleAt(id) }); return t.charAt(0).toUpperCase() + t.slice(1); })()];
      else if (last?.to === "offline") sub = [L(`Visto por último ${relTime(last.at)}`, `Last seen ${relTime(last.at)}`)];
      else sub = [friend ? "Offline" : L("Sem status (não é amigo)", "No status (not a friend)")];
      if (deleted) sub.push(L(`${deleted} ${plural(deleted, "apagada", "apagadas")}`, `${deleted} deleted`));
      return h(NavRow, { key: id, avatar: h(Avatar, { userId: id, status }), title: nameOf(id, list[id]), subtitle: joinNodes(sub), onClick: () => nav.push({ type: "vipPerson", userId: id }) });
    })),
    h(VipAddById, null),
    h("div", { className: "dmtt-sec-f" }, L("Também dá pra adicionar pelo botão direito na pessoa › Lista VIP.", "You can also right-click a person › VIP list.")),
    h(RemovedVips));
}

const PRESENCE_VERB = labelMap(
  { online: "Ficou online", idle: "Ficou ausente", dnd: "Ativou não perturbar", offline: "Ficou offline", streaming: "Começou a transmitir" },
  { online: "Went online", idle: "Went idle", dnd: "Turned on Do Not Disturb", offline: "Went offline", streaming: "Started streaming" });
function ActivityList({ id, events }) {
  const [limit, setLimit] = React.useState(80);
  const mine = events.filter((e) => e.userId === id && (e.type === "presence" || e.type === "invisible"));
  if (!mine.length) return h(Empty, { icon: "sparkle", title: L("Sem atividade ainda", "No activity yet") }, isFriendOf(id) ? L("As mudanças de status aparecem aqui assim que acontecerem.", "Status changes show up here as they happen.") : L("Essa pessoa não é sua amiga: o Discord só manda o status dela se vocês estiverem num servidor em comum.", "This person isn't your friend: Discord only sends their status if you share a server."));
  const presence = mine.filter((e) => e.type === "presence");
  const durationOf = (e) => { const i = presence.indexOf(e); if (i < 0) return null; const newer = i > 0 ? presence[i - 1] : null; return newer ? L(`por ${fmtDur(newer.at - e.at)}`, `for ${fmtDur(newer.at - e.at)}`) : L(`há ${fmtDur(Date.now() - e.at)}`, `${fmtDur(Date.now() - e.at)} ago`); };
  const snap = seenSnap(`vip:${id}:activity`);
  return h(React.Fragment, null, h(DayList, { items: mine.slice(0, limit), getTime: (e) => e.at, render: (e, i) => h(Flash, { key: `${e.at}-${i}`, isNew: e.at > snap }, e.type === "invisible"
    ? h("div", { key: `${e.at}-${i}`, className: "dmtt-row" },
        h("span", { className: "dmtt-tl-dot dmtt-dot-invisible" }),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, h("span", { className: "dmtt-num dmtt-time-lead" }, fmtHM(e.at)), L("Visto invisível", "Seen while invisible")),
          h("span", { className: "dmtt-row-sub" }, invisViaText(e, true))))
    : h("div", { key: `${e.at}-${i}`, className: "dmtt-row" },
        h("span", { className: `dmtt-tl-dot dmtt-dot-${e.to}` }),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, h("span", { className: "dmtt-num dmtt-time-lead" }, fmtHM(e.at)), PRESENCE_VERB[e.to] || e.to),
          h("span", { className: "dmtt-row-sub" }, joinNodes([durationOf(e), e.to !== "offline" ? h(DeviceTrail, { e }) : null]))))) }),
    mine.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 80) }, L("Mostrar mais", "Show more")) : null);
}
function MessagesList({ id, messages }) {
  useBus(reactBus);
  const [mode, setMode] = useNavState("msgMode", "a");
  const onlyChanged = mode === "c";
  const [where, setWhere] = useNavState("msgWhere", "all");
  const [limit, setLimit] = React.useState(50);
  const timeOf = (m) => (m.kind === "reaction" ? m.at : m.createdAt);
  const reacts = getVipReactions().filter((r) => r.userId === id);
  let mine = [...messages.filter((m) => m.userId === id), ...reacts].sort((a, b) => timeOf(b) - timeOf(a));
  const changed = mine.filter((m) => m.deletedAt || m.edits?.length).length;
  if (where === "guild") mine = mine.filter((m) => m.guildId);
  if (where === "dm") mine = mine.filter((m) => !m.guildId);
  if (onlyChanged) mine = mine.filter((m) => m.deletedAt || m.edits?.length);
  if (mode === "r") mine = mine.filter((m) => m.kind === "reaction");
  return h(React.Fragment, null,
    h("div", { className: "dmtt-row2" },
      h(Chips, { label: L("Filtrar", "Filter"), value: mode, onChange: setMode, options: [["a", L("Todas", "All")], ["c", L("Apagadas/editadas", "Deleted/edited"), changed], ["r", L("Reações", "Reactions"), reacts.length]] }),
      h(Chips, { label: L("Onde", "Where"), value: where, onChange: setWhere, options: [["all", L("Tudo", "Everywhere")], ["guild", L("Servidores", "Servers")], ["dm", L("Privado", "DMs")]] })),
    mine.length ? h(DayList, { items: mine.slice(0, limit), getTime: timeOf, render: (m) => {
      if (m.kind === "reaction") return h(ReactionCard, { key: m.id, r: m, showPlace: true });
      const edited = m.edits?.length > 0;
      const current = edited ? m.edits[m.edits.length - 1].content : m.content;
      const body = current || (m.attachments?.length ? "" : m.stickers?.length ? L(`[figurinha: ${m.stickers.join(", ")}]`, `[sticker: ${m.stickers.join(", ")}]`) : NO_TEXT());
      return h(Flash, { key: m.id, isNew: activityAt(m) > seenSnap(`vip:${id}:messages`) }, h(MessageEntry, { m, body, edited }));
    } }) : h(Empty, { icon: "at", title: onlyChanged ? L("Nada apagado ou editado", "Nothing deleted or edited") : mode === "r" ? L("Nenhuma reação ainda", "No reactions yet") : L("Nenhuma mensagem ainda", "No messages yet") }),
    mine.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 50) }, L("Mostrar mais", "Show more")) : null);
}
function MessageEntry({ m, body, edited, who }) {
  const [open, setOpen] = React.useState(false);
  const place0 = m.guildId ? [`#${m.channelName || L("canal", "channel")}`, m.guildName].filter(Boolean).join(" · ") : m.channelName ? L(`Grupo ${m.channelName}`, `Group ${m.channelName}`) : L("Privado", "DM");
  return h("div", { className: "dmtt-card" },
    h("div", { className: "dmtt-card-head" },
      who ? h(Avatar, { userId: m.userId, size: 22 }) : null,
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-sub dmtt-strong" }, who ? `${nameOf(m.userId, getVipList()[m.userId] || {})} · ${place0}` : place0)),
      m.deletedAt ? h("span", { className: "dmtt-tag is-red", title: L(`Ficou ${fmtDur(m.deletedAt - m.createdAt)} no ar`, `Up for ${fmtDur(m.deletedAt - m.createdAt)}`) }, L(`Apagada ${fmtDM(m.deletedAt)}`, `Deleted ${fmtDM(m.deletedAt)}`)) : null,
      edited ? h("button", { className: "dmtt-tag is-btn", onClick: () => setOpen(!open) }, L(`Editada ${m.edits.length}×`, `Edited ${m.edits.length}×`)) : null,
      h("span", { className: "dmtt-row-time" }, fmtHM(m.createdAt))),
    body ? h("div", { className: `dmtt-bubble ${m.deletedAt ? "is-deleted" : ""}` }, body) : null,
    h(MediaStrip, { m }),
    open ? h(VersionTimeline, { m }) : null,
    !m.deletedAt ? h("button", { className: "dmtt-link", onClick: () => jumpTo(m.guildId, m.channelId, m.id) }, L("Ir pra mensagem", "Jump to message")) : null);
}

function VersionTimeline({ m }) {
  const vs = [{ at: m.createdAt, content: m.content }, ...(m.edits || [])];
  const last = vs.length - 1;
  const rows = [];
  vs.forEach((v, i) => {
    if (i > 0) {
      const gap = fmtDur(v.at - vs[i - 1].at);
      rows.push(h("div", { key: `g${i}`, className: "dmtt-ver-row is-gap", "aria-hidden": "true" },
        h("span", { className: "dmtt-ver-time" }),
        h("span", { className: "dmtt-ver-rail" }),
        h("span", { className: "dmtt-ver-gap" }, L(`${gap} depois`, `${gap} later`))));
    }
    rows.push(h("div", {
      key: i, role: "listitem", className: `dmtt-ver-row${i === 0 ? " is-first" : ""}${i === last ? " is-last" : ""}`,
      "aria-label": i === 0 ? L(`Original, ${fmtHM(v.at)}`, `Original, ${fmtHM(v.at)}`) : L(`Edição às ${fmtHM(v.at)}, ${fmtDur(v.at - vs[i - 1].at)} depois`, `Edit at ${fmtHM(v.at)}, ${fmtDur(v.at - vs[i - 1].at)} later`),
    },
      h("span", { className: "dmtt-ver-time", title: fmtDate(v.at) }, fmtHM(v.at)),
      h("span", { className: "dmtt-ver-rail", "aria-hidden": "true" }, h("span", { className: "dmtt-ver-dot" })),
      h("span", { className: "dmtt-ver-text" }, v.content || NO_TEXT())));
  });
  return h("div", { className: "dmtt-ver", role: "list" }, rows);
}

function VipBadge({ watched }) {
  const label = watched ? L("Pessoa monitorada", "Person you're watching") : L("Está na sua Lista VIP", "On your VIP list");
  return h("span", { className: `dmtt-tag dmtt-vipstar ${watched ? "is-orange" : "is-vip"}`, title: label, role: "img", "aria-label": label },
    h("svg", { viewBox: "0 0 24 24", width: 13, height: 13, "aria-hidden": "true" }, h("path", { d: SI.star, fill: "currentColor" })));
}
function PeerStack({ peers, max = 4 }) {
  if (!peers?.length) return null;
  return h("span", { className: "dmtt-peers", title: peers.map((p) => p.name).join(", ") },
    peers.slice(0, max).map((p) => h("img", { key: p.id, src: p.avatarURL || avatarOf(UserStore?.getUser?.(p.id), p.id), alt: "" })),
    peers.length > max ? h("span", { className: "dmtt-peers-more" }, `+${peers.length - max}`) : null);
}
const FLAG_ICON = {
  muted: "M2 2l20 20M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6M17 16.95A7 7 0 0 1 5 12v-2M19 10v2a7 7 0 0 1-.11 1.23M12 19v3M8 22h8",
  deafened: "M2 2l20 20M3 18v-6a9 9 0 0 1 14.2-7.35M21 12v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3",
  streamed: "M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 21h8M12 17v4M12 13V7M9 10l3-3 3 3",
  video: "M23 7l-7 5 7 5V7zM3 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
};
const FLAG_TITLE = labelMap(
  { muted: "Microfone mutado", deafened: "Áudio desativado", streamed: "Transmitindo a tela", video: "Câmera ligada" },
  { muted: "Muted", deafened: "Deafened", streamed: "Screen sharing", video: "Camera on" });
const FLAG_EVENT = (flag, on) => ({
  muted: on ? L("Mutou o microfone", "Muted") : L("Desmutou o microfone", "Unmuted"),
  deafened: on ? L("Desativou o áudio", "Deafened") : L("Ativou o áudio", "Undeafened"),
  streamed: on ? L("Começou a transmitir a tela", "Started screen sharing") : L("Parou de transmitir", "Stopped screen sharing"),
  video: on ? L("Ligou a câmera", "Turned camera on") : L("Desligou a câmera", "Turned camera off"),
}[flag] || flag);
function FlagIcon({ flag, size = 13 }) { return h("span", { className: `dmtt-device dmtt-flag-${flag}`, title: FLAG_TITLE[flag] }, h(SIcon, { d: FLAG_ICON[flag], size })); }
function finalFlags(v) {
  if (v.final) return v.final;
  const base = v.initial ? { ...v.initial } : { muted: !!v.muted, deafened: !!v.deafened, streamed: !!v.streamed, video: !!v.video };
  for (const e of (v.events || [])) if (e.flag in base) base[e.flag] = !!e.on;
  return base;
}
const shownFlags = (fl) => Object.keys(FLAG_ICON).filter((f) => fl[f] && !(f === "muted" && fl.deafened));
function liveFlagsOf(userId) {
  const vs = normVS(safe(() => VoiceStateStore?.getVoiceStateForUser?.(userId)));
  return vs ? { muted: vs.selfMute || vs.mute, deafened: vs.selfDeaf || vs.deaf, streamed: vs.selfStream, video: vs.selfVideo } : null;
}
const withN = (n) => L(`com ${n}`, `with ${n}`);
const alone = () => L("sozinho", "alone");
function ComboBell({ vipId, pid }) {
  const ref = React.useRef(null);
  const on = !!callWithOf(vipId)[pid];
  const label = on ? L(`Avisando quando ${nameOf(vipId)} estiver em call com ${nameOf(pid)}. Clique pra parar`, `Alerting when ${nameOf(vipId)} is in a call with ${nameOf(pid)}. Click to stop`) : L(`Avisar quando ${nameOf(vipId)} estiver em call com ${nameOf(pid)}`, `Alert me when ${nameOf(vipId)} is in a call with ${nameOf(pid)}`);
  React.useEffect(() => {
    let tip = null;
    try { if (ref.current) tip = UI.createTooltip(ref.current, label, { side: "top" }); } catch {}
    return () => { try { tip?.hide?.(); } catch {} };
  }, [label]);
  return h("button", { ref, className: `dmtt-vpeer-btn ${on ? "is-on" : ""}`, "aria-label": label, "aria-pressed": on, onClick: (ev) => { ev.stopPropagation(); toggleCallWith(vipId, pid); } }, h(SIcon, { d: SI.bell, size: 14 }));
}
function Companions({ id }) {
  const [all, setAll] = React.useState(false);
  const list = callCompanions(id);
  if (!list.length) return null;
  const shown = all ? list : list.slice(0, 3);
  return h(Group, { header: L("Companhias de call", "Call companions"), footer: L("Com quem esse VIP mais fica em call, pelas calls que o Lurk tem guardadas. O sino avisa quando os dois estiverem juntos numa call.", "Who this VIP is in calls with the most, from the calls Lurk has saved. The bell alerts you when the two are in a call together.") },
    shown.map((c, i) => h("div", { key: c.id, className: "dmtt-row" },
      h("span", { className: "dmtt-rank" }, i + 1),
      h(Avatar, { userId: c.id, url: c.avatarURL, size: 30 }),
      (() => {
        const curName = nameOf(c.id, c), curUser = usernameOf(c.id, c);
        const otherNames = (c.names || []).filter((n) => n && n !== curName);
        const otherUsers = (c.usernames || []).filter((u) => u && u !== curUser);
        const aka = [...otherNames, ...otherUsers.map((u) => `@${u}`)];
        return h("span", { className: "dmtt-row-main" },
          h("span", { className: "dmtt-row-title" }, curName, curUser ? h("span", { className: "dmtt-row-user" }, ` @${curUser}`) : null, isVip(c.id) ? h("span", { style: { marginLeft: 6 } }, h(VipBadge, null)) : null),
          h("span", { className: "dmtt-row-sub" }, joinNodes([`${c.calls} ${plural(c.calls, "call", "calls")}`, c.ms >= 60000 ? L(`${fmtDur(c.ms)} juntos`, `${fmtDur(c.ms)} together`) : null, L(`última ${relTime(c.lastAt)}`, `last ${relTime(c.lastAt)}`)].filter(Boolean))),
          aka.length ? h("span", { className: "dmtt-row-sub dmtt-aka" }, L(`Também: ${aka.join(", ")}`, `Also: ${aka.join(", ")}`)) : null);
      })(),
      h(ComboBell, { vipId: id, pid: c.id }),
      h(ProfileButton, { pid: c.id }))),
    list.length > 3 ? h("button", { className: "dmtt-row dmtt-row-action", onClick: () => setAll(!all) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, all ? L("Mostrar menos", "Show less") : L(`Ver todas (${list.length})`, `See all (${list.length})`)))) : null);
}
function ProfileButton({ pid }) {
  const ref = React.useRef(null);
  const label = L(`Abrir o perfil de ${nameOf(pid)}`, `Open ${nameOf(pid)}'s profile`);
  React.useEffect(() => {
    let tip = null;
    try { if (ref.current) tip = UI.createTooltip(ref.current, label, { side: "top" }); } catch {}
    return () => { try { tip?.hide?.(); } catch {} };
  }, [label]);
  return h("button", { ref, className: "dmtt-vpeer-btn", "aria-label": label, onClick: (ev) => { ev.stopPropagation(); openProfile(pid); } }, h(SIcon, { d: SI.person, size: 14 }));
}
function mergeSplitCalls(force) {
  if (!force && Data.load(k("voiceMerged1"))) return;
  const d = loadVip();
  const list = (d.voice || []).slice().sort((a, b) => b.joinedAt - a.joinedAt);
  const out = [];
  let merged = 0;
  for (const s of list) {
    const newer = out.find((x) => x.userId === s.userId);
    if (newer && newer.channelId === s.channelId && newer.already && newer.joinedAt - (s.leftAt || 0) <= RESUME_GAP && newer.joinedAt >= (s.leftAt || 0) - 60000) {
      const peers = new Map((s.peers || []).map((p) => [p.id, { ...p }]));
      for (const p of newer.peers || []) {
        const old = peers.get(p.id);
        peers.set(p.id, old ? { ...old, leftAt: p.leftAt || null, already: old.already } : { ...p, already: false });
      }
      Object.assign(newer, { joinedAt: s.joinedAt, already: !!s.already, peers: [...peers.values()], events: [...(s.events || []), ...(newer.events || [])],
        muted: newer.muted || s.muted, deafened: newer.deafened || s.deafened, streamed: newer.streamed || s.streamed, video: newer.video || s.video, limit: newer.limit || s.limit || 0, initial: s.initial || newer.initial });
      merged++;
      continue;
    }
    out.push(s);
  }
  if (merged) { d.voice = out; saveVipSoon("voice"); vipBus.emit(); }
  Data.save(k("voiceMerged1"), Date.now());
}
function VoiceDetail({ v, live, vipId }) {
  const end = live ? Date.now() : v.leftAt;
  const peers = live
    ? [...new Set([...v.peers, ...usersInChannel(v.channelId)])].filter((pid) => pid !== vipId).map((pid) => {
        const u = UserStore?.getUser?.(pid); const log = v.peerLog?.[pid] || {};
        const lf = !log.leftAt ? liveFlagsOf(pid) : null;
        return { id: pid, name: nameOf(pid), username: u?.username, avatarURL: avatarOf(u, pid), joinedAt: log.joinedAt || v.joinedAt, leftAt: log.leftAt || null, already: !!log.already, stream: !!(log.stream || lf?.streamed), video: !!(log.video || lf?.video) };
      })
    : (v.peers || []).slice();
  peers.sort((a, b) => (!!a.leftAt - !!b.leftAt) || (a.leftAt ? b.leftAt - a.leftAt : (a.joinedAt || 0) - (b.joinedAt || 0)));
  const firstGone = peers.findIndex((p) => p.leftAt);
  const rawEvents = v.events || [];
  const evs = rawEvents.filter((e) => !(e.flag === "muted" && rawEvents.some((x) => x.flag === "deafened" && x.on === e.on && Math.abs(x.at - e.at) < 1000)));
  const initOn = v.initial ? shownFlags(v.initial) : [];
  const timeline = [
    { at: v.joinedAt, initFlags: initOn, text: v.already ? L("Já estava na call quando o Lurk começou", "Was already in the call when Lurk started") : v.byDiscord ? L("Entrou na call (hora informada pelo Discord)", "Joined the call (time given by Discord)") : L("Entrou na call", "Joined the call") },
    ...evs.map((e) => ({ at: e.at, flag: e.flag, on: e.on, text: FLAG_EVENT(e.flag, e.on) })),
    ...(!live ? [{ at: v.leftAt, text: v.cut ? L("Fim do registro (Discord fechado)", "Recording ended (Discord closed)") : L("Saiu da call", "Left the call") }] : []),
    ...(!live ? (v.peers || []).filter((p) => p.leftAfterVip != null).map((p) => ({ at: p.leftAt, after: true, text: L(`${p.name || nameOf(p.id)} saiu ${p.approxLeft ? "em até " : ""}${fmtDur(p.leftAfterVip)} depois`, `${p.name || nameOf(p.id)} left ${p.approxLeft ? "within " : ""}${fmtDur(p.leftAfterVip)} later`) })) : []),
    ...(!live && v.watchUntil && !v.watchDone && Date.now() < v.watchUntil ? [{ at: v.leftAt + 1, after: true, text: L(`Acompanhando quem sai por mais ${Math.max(1, Math.ceil((v.watchUntil - Date.now()) / 60000))} min`, `Watching who leaves for ${Math.max(1, Math.ceil((v.watchUntil - Date.now()) / 60000))} more min`) }] : []),
    ...(!live && v.watchDone && v.watchLive !== false && !(v.peers || []).some((p) => p.leftAfterVip != null) ? [{ at: v.watchUntil, after: true, text: L("Ninguém mais saiu nos 3 minutos seguintes", "Nobody else left in the next 3 minutes") }] : []),
  ].sort((a, b) => a.at - b.at);
  const profileBtn = (pid) => h(ProfileButton, { pid });
  const vipUser = vipId ? UserStore?.getUser?.(vipId) : null;
  const vipFlags = live ? (liveFlagsOf(vipId) || v.now || {}) : finalFlags(v);
  const inNow = live ? usersInChannel(v.channelId).length : 0;
  const limit = Number(live ? safe(() => ChannelStore?.getChannel?.(v.channelId)?.userLimit) || v.limit : v.limit) || 0;
  const total = peers.length + (vipId ? 1 : 0);
  const history = vipId ? (loadVip().voice || []).filter((x) => x.userId === vipId).sort((a, b) => b.joinedAt - a.joinedAt) : [];
  const prevSession = live ? history[0] : history.find((x) => x.joinedAt < v.joinedAt);
  const together = (pid) => history.filter((x) => (x.peers || []).some((q) => q.id === pid)).length + (live ? 1 : 0);
  const wasInPrev = (pid) => !!prevSession && (prevSession.peers || []).some((q) => q.id === pid);
  const companyLine = (pid) => {
    if (!vipId) return null;
    const n = together(pid);
    return joinNodes([L(`${n} ${plural(n, "call", "calls")} com ${nameOf(vipId, getVipList()[vipId] || {})}`, `${n} ${plural(n, "call", "calls")} with ${nameOf(vipId, getVipList()[vipId] || {})}`), wasInPrev(pid) ? h("span", { className: "dmtt-vprev" }, L("também na última call", "also in the last call")) : null]);
  };
  return h("div", { className: "dmtt-sub dmtt-vdetail" },
    live && vipId ? h(StreamPreview, { v }) : null,
    !live && vipId ? h(StreamShotsStrip, { v }) : null,
    h("div", { className: "dmtt-mini-h" }, live ? L(`Na call · ${inNow || total}`, `In the call · ${inNow || total}`) : L(`Quem estava · ${total}`, `Who was there · ${total}`)),
    live && !isLiveGuild(v.guildId) ? h("div", { className: "dmtt-muted dmtt-small dmtt-vlimit" }, L("Você não está com esse servidor aberto, então o Discord só manda as mudanças dessa call de tempos em tempos. Abrir o servidor deixa tudo ao vivo.", "You don't have this server open, so Discord only sends this call's changes every so often. Opening the server makes it live.")) : null,
    limit ? h("div", { className: "dmtt-muted dmtt-small dmtt-vlimit" }, live ? L(`${inNow || total} de ${limit} lugares ocupados`, `${inNow || total} of ${limit} spots taken`) : L(`Limite da call: ${limit} ${plural(limit, "pessoa", "pessoas")}`, `Call limit: ${limit} ${plural(limit, "person", "people")}`)) : null,
    vipId ? h("div", { className: "dmtt-vpeer is-self" },
      h(Avatar, { userId: vipId, size: 26 }),
      h("span", { className: "dmtt-row-main" },
        h("span", { className: "dmtt-row-title dmtt-small" }, nameOf(vipId, getVipList()[vipId] || {}), vipUser?.username ? h("span", { className: "dmtt-row-user" }, ` @${vipUser.username}`) : null),
        h("span", { className: "dmtt-row-sub" }, joinNodes([v.already ? L("já estava", "already there") : L(`entrou ${fmtHM(v.joinedAt)}`, `joined ${fmtHM(v.joinedAt)}`), live ? L("na call", "in the call") : L(`saiu ${fmtHM(v.leftAt)}`, `left ${fmtHM(v.leftAt)}`)]))),
      h("span", { className: "dmtt-devices" }, shownFlags(vipFlags).map((f) => h(FlagIcon, { key: f, flag: f }))),
      h(VipBadge, { watched: true }),
      profileBtn(vipId)) : null,
    peers.length ? peers.flatMap((p, i) => {
      const sep = i === firstGone ? [h("div", { key: "gone-sep", className: "dmtt-vpeer-sep" }, live ? L("Saíram da call", "Left the call") : L("Saíram antes", "Left earlier"))] : [];
      const flags = live && !p.leftAt ? liveFlagsOf(p.id) : null;
      const range = p.joinedAt ? joinNodes([
        p.already || p.joinedAt <= v.joinedAt ? L("já estava", "already there") : L(`entrou ${fmtHM(p.joinedAt)}`, `joined ${fmtHM(p.joinedAt)}`),
        p.leftAt ? L(`saiu ${fmtHM(p.leftAt)}`, `left ${fmtHM(p.leftAt)}`) : live ? L("na call", "in the call") : p.stayedAfter ? null : L("até o fim", "until the end"),
        !live && p.leftAfterVip != null ? h("span", { className: "dmtt-vprev" }, L(`${p.approxLeft ? "em até " : ""}${fmtDur(p.leftAfterVip)} depois de ${nameOf(vipId, getVipList()[vipId] || {})}`, `${p.approxLeft ? "within " : ""}${fmtDur(p.leftAfterVip)} after ${nameOf(vipId, getVipList()[vipId] || {})}`)) : null,
        !live && p.stayedAfter ? L(`continuou depois que ${nameOf(vipId, getVipList()[vipId] || {})} saiu`, `stayed after ${nameOf(vipId, getVipList()[vipId] || {})} left`) : null].filter(Boolean)) : null;
      return [...sep, h("div", { key: p.id, className: `dmtt-vpeer ${p.leftAt ? "is-gone" : ""}` },
        h(Avatar, { userId: p.id, url: p.avatarURL, size: 26 }),
        h("span", { className: "dmtt-row-main" },
          h("span", { className: "dmtt-row-title dmtt-small" }, p.name || nameOf(p.id), p.username ? h("span", { className: "dmtt-row-user" }, ` @${p.username}`) : null),
          range ? h("span", { className: "dmtt-row-sub" }, range) : null,
          vipId ? h("span", { className: "dmtt-row-sub" }, companyLine(p.id)) : null),
        flags ? h("span", { className: "dmtt-devices" }, shownFlags(flags).map((f) => h(FlagIcon, { key: f, flag: f }))) : null,
        isVip(p.id) ? h(VipBadge, null) : null,
        vipId ? h(ComboBell, { vipId, pid: p.id }) : null,
        profileBtn(p.id))];
    }) : h("div", { className: "dmtt-muted dmtt-small" }, live ? L("Está sozinho na call.", "Alone in the call.") : L("Ficou sozinho na call.", "Was alone in the call.")),
    h("div", { className: "dmtt-mini-h" }, L("Linha do tempo", "Timeline")),
    timeline.map((t, i) => h("div", { key: i, className: "dmtt-vt" },
      h("span", { className: "dmtt-num dmtt-muted" }, fmtTime(t.at)),
      t.flag ? h(FlagIcon, { flag: t.flag }) : h("span", { className: "dmtt-vt-dot" }),
      h("span", { className: (t.flag && !t.on) || t.after ? "dmtt-muted" : null }, t.text),
      t.initFlags && t.initFlags.length ? h("span", { className: "dmtt-devices", style: { marginLeft: 6 } }, t.initFlags.map((f) => h(FlagIcon, { key: f, flag: f }))) : null)),
    h("div", { className: "dmtt-vt-foot" },
      h("span", { className: "dmtt-muted" }, L(`${fmtDur(end - v.joinedAt)} no total`, `${fmtDur(end - v.joinedAt)} total`)),
      h("button", { className: "dmtt-link", onClick: () => jumpTo(v.guildId, v.channelId) }, L("Abrir canal", "Open channel"))));
}
const CC_PHONE = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.8 2z";
const CC_USERS = "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75";
const CC_USER = "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z";
const CC_CHAT = "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z";
const CC_VOLUME = "M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14";
function callKind(v) {
  if (v.guildId) return "guild";
  const ch = ChannelStore?.getChannel?.(v.channelId);
  if (ch ? ch.type === 3 : !!v.channelName) return "group";
  return "dm";
}
function flagSpans(v, end) {
  const out = {};
  const evs = (v.events || []).slice().sort((a, b) => a.at - b.at);
  for (const f of ["muted", "deafened", "streamed", "video"]) {
    let on = !!v.initial?.[f], since = v.joinedAt, total = 0;
    for (const e of evs) {
      if (e.flag !== f) continue;
      if (e.on && !on) { on = true; since = e.at; }
      else if (!e.on && on) { on = false; total += e.at - since; }
    }
    if (on) total += end - since;
    out[f] = { total, on, since: on ? since : null };
  }
  return out;
}
function CallChips({ v, live, end }) {
  const sp = flagSpans(v, end);
  const now = live ? (v.now || {}) : {};
  const chips = [];
  if (live) {
    if (now.deafened) chips.push(["deafened", end - (sp.deafened.since || v.joinedAt)]);
    else if (now.muted) chips.push(["muted", end - (sp.muted.since || v.joinedAt)]);
    if (now.streamed) chips.push(["streamed", end - (sp.streamed.since || v.joinedAt)]);
    if (now.video) chips.push(["video", end - (sp.video.since || v.joinedAt)]);
  } else {
    if (sp.video.total > 0 || v.video) chips.push(["video", sp.video.total]);
    if (sp.streamed.total > 0 || v.streamed) chips.push(["streamed", sp.streamed.total]);
  }
  if (!chips.length) return null;
  const tip = (f, ms) => live ? `${FLAG_TITLE[f]} ${L("há", "for")} ${fmtDur(ms)}` : (f === "video" ? L(`Ligou a câmera por ${fmtDur(ms)} nessa call`, `Had the camera on for ${fmtDur(ms)} in this call`) : L(`Transmitiu a tela por ${fmtDur(ms)} nessa call`, `Shared the screen for ${fmtDur(ms)} in this call`));
  return h("span", { className: "dmtt-cc-acts" }, chips.map(([f, ms]) => h("span", { key: f, className: `dmtt-cc-chip ${live ? `is-${f}` : "is-past"}`, title: tip(f, ms) },
    h(SIcon, { d: FLAG_ICON[f], size: 13 }),
    !live ? h("span", { className: "dmtt-cc-check" }, h(SIcon, { d: "M20 6L9 17l-5-5", size: 10, sw: 3 })) : null,
    h("span", { className: "dmtt-num" }, fmtDur(Math.max(ms, 60000))))));
}
function CallPlace({ v, live, meIn }) {
  const kind = callKind(v);
  const g = v.guildId ? safe(() => GuildStore?.getGuild?.(v.guildId)) : null;
  const you = meIn ? h("span", { className: "dmtt-cc-you" }, L("com você", "with you")) : null;
  if (kind === "guild") {
    const gname = g?.name || v.guildName || L("Servidor", "Server");
    return h(React.Fragment, null,
      h("span", { className: "dmtt-cc-line", title: gname }, h("span", { className: "dmtt-cc-ico" }, h(GuildIcon, { g: g || { id: v.guildId, name: gname }, size: 16 })), h("span", { className: "dmtt-cc-txt is-strong" }, gname)),
      h("span", { className: "dmtt-cc-line", title: v.channelName || "" }, h("span", { className: "dmtt-cc-ico" }, h(SIcon, { d: CC_VOLUME, size: 14 })), h("span", { className: "dmtt-cc-txt" }, v.channelName || L("canal de voz", "voice channel")), you));
  }
  const group = kind === "group";
  const ch = ChannelStore?.getChannel?.(v.channelId);
  const gname = group ? (v.channelName || channelLabel(ch) || L("Grupo", "Group")) : null;
  return h(React.Fragment, null,
    h("span", { className: "dmtt-cc-line" }, h("span", { className: "dmtt-cc-ico is-dm" }, h(SIcon, { d: group ? CC_USERS : CC_PHONE, size: 14 })), h("span", { className: "dmtt-cc-txt is-dm" }, group ? L("Call em grupo", "Group call") : L("Call no privado", "DM call"))),
    h("span", { className: "dmtt-cc-line", title: gname || "" }, h("span", { className: "dmtt-cc-ico" }, h(SIcon, { d: group ? CC_CHAT : CC_USER, size: 14 })),
      h("span", { className: "dmtt-cc-txt" }, group ? gname : meIn ? L("só vocês dois", "just the two of you") : L("você não entrou", "you didn't join")), you));
}
function CallPeople({ v, live, peers }) {
  const me = myId();
  const others = peers.filter((p) => p.id !== me);
  const meIn = others.length !== peers.length;
  const label = live
    ? (peers.length ? h("span", { className: "dmtt-cc-count is-live" }, h("span", { className: "dmtt-cc-ld" }), L(`${peers.length + 1} na call`, `${peers.length + 1} in the call`)) : h("span", { className: "dmtt-cc-count" }, h("span", { className: "dmtt-cc-ld is-off" }), L("sozinho", "alone")))
    : h("span", { className: "dmtt-cc-count" }, others.length ? L(`esteve com ${others.length}`, `was with ${others.length}`) : meIn ? L("só com você", "just with you") : L("ficou sozinho", "was alone"));
  return h("span", { className: `dmtt-cc-side ${live ? "" : "is-past"}` }, label, live && v.now?.streamed ? h(StreamThumb, { v, fallback: h(PeerStack, { peers, max: peers.length > 4 ? 3 : 4 }) }) : h(PeerStack, { peers, max: peers.length > 4 ? 3 : 4 }));
}
function StreamThumb({ v, fallback }) {
  useBus(streamBus, mediaBus);
  const [pos, setPos] = React.useState(null);
  const ref = React.useRef(null);
  const shot = streamShotsOf(v.userId, streamStartOf(v))[0];
  const full = shot ? mediaFilePath(v.userId, shot.file) : null;
  const url = useLocalUrl(full);
  if (!url) return fallback || null;
  const show = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const w = 336, hgt = 222;
    const left = r.left - w - 12 >= 8 ? r.left - w - 12 : Math.min(window.innerWidth - w - 8, r.right + 12);
    const top = Math.max(8, Math.min(window.innerHeight - hgt - 8, r.top + r.height / 2 - hgt / 2));
    setPos({ left, top });
  };
  const portal = ReactDOMClient?.createPortal || BdApi.ReactDOM?.createPortal;
  const open = (e) => { e.stopPropagation(); openViewer({ uid: v.userId, a: { name: L("Transmissão", "Stream"), local: shot.file, type: "image/jpeg" }, kind: "image", full, name: L("Transmissão", "Stream") }); };
  const pop = pos ? h("div", { className: "dmtt-sthumb-pop", style: pos },
    h("div", { className: "dmtt-sthumb-pop-img" }, h("img", { src: url, alt: "" }), h("span", { className: "dmtt-sprev-live" }, L("AO VIVO", "LIVE"))),
    h("div", { className: "dmtt-sthumb-pop-cap" }, h("b", null, nameOf(v.userId, getVipList()[v.userId] || {})), h("span", null, L(`prévia de ${fmtHM(shot.at)}`, `preview from ${fmtHM(shot.at)}`)))) : null;
  return h("span", { ref, className: "dmtt-sthumb", role: "button", tabIndex: 0, title: "", onClick: open, onMouseEnter: show, onMouseLeave: () => setPos(null) },
    h("img", { src: url, alt: "" }),
    h("span", { className: "dmtt-sthumb-dot" }),
    pop && portal ? portal(pop, document.body) : null);
}
function CallCard({ v, live, title, onToggle, avatarId }) {
  const end = live ? Date.now() : v.leftAt;
  const me = myId();
  const peers = live
    ? [...new Set([...v.peers, ...usersInChannel(v.channelId)])].filter((pid) => pid !== v.userId).map((pid) => ({ id: pid, name: nameOf(pid) }))
    : (v.peers || []);
  const meIn = peers.some((p) => p.id === me);
  const time = live ? L(`${fmtHM(v.joinedAt)} · há ${fmtDur(end - v.joinedAt)}`, `${fmtHM(v.joinedAt)} · ${fmtDur(end - v.joinedAt)} ago`) : `${fmtHM(v.joinedAt)} – ${fmtHM(v.leftAt)} · ${v.already ? "≥ " : ""}${fmtDur(end - v.joinedAt)}`;
  return h("div", { className: "dmtt-row dmtt-cc", style: { cursor: "pointer" }, onClick: onToggle },
    live ? h("span", { className: "dmtt-live-dot" }) : h("span", { className: "dmtt-tl-dot dmtt-dot-offline" }),
    avatarId ? h(Avatar, { userId: avatarId, size: 36 }) : null,
    h("span", { className: "dmtt-cc-main" },
      h("span", { className: "dmtt-cc-top" }, h("span", { className: "dmtt-cc-title" }, title), h("span", { className: "dmtt-cc-time dmtt-num" }, time)),
      h(CallPlace, { v, live, meIn }),
      h(CallChips, { v, live, end }),
      v.cut ? h("span", { className: "dmtt-cc-note" }, L("até o Discord fechar", "until Discord closed")) : null),
    h(CallPeople, { v, live, peers }),
    h("span", { className: "dmtt-chev dmtt-chev-rot" }, h(Icon, { d: ICON_CHEVRON, size: 14 })));
}
function VoiceSessionRow({ v, vipId }) {
  const [open, setOpen] = React.useState(false);
  return h("div", { className: `dmtt-cell ${open ? "is-open" : ""}` },
    h(CallCard, { v, live: false, title: L("Call", "Call"), onToggle: () => setOpen(!open) }),
    open ? h(VoiceDetail, { v, vipId }) : null);
}
function VoiceFeed() {
  useBus(vipBus, callBus, seenBus);
  useTicker(30000);
  const sessions = vipVoiceSessions().sort((a, b) => (b.v.joinedAt || 0) - (a.v.joinedAt || 0));
  const [limit, setLimit] = React.useState(50);
  const seen = seenSnap("vipHist:calls");
  if (!sessions.length) return h(Empty, { icon: "headset", title: getSettings().vipTrackVoice ? L("Nenhuma call ainda", "No calls yet") : L("Registro de calls desligado", "Call tracking is off") }, getSettings().vipTrackVoice ? L("Aparece aqui quando um VIP entrar numa call.", "Shows up here when a VIP joins a call.") : L("Ative em Ajustes › Lista VIP.", "Turn it on in Settings › VIP list."));
  return h(React.Fragment, null,
    h(DayList, { items: sessions.slice(0, limit), getTime: (x) => x.v.joinedAt, render: (x) => h(Flash, { key: `${x.v.userId}-${x.v.joinedAt}`, isNew: (x.v.joinedAt || 0) > seen }, h(VoiceFeedRow, { v: x.v, live: x.live })) }),
    sessions.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 50) }, L("Mostrar mais", "Show more")) : null);
}
function VoiceFeedRow({ v, live }) {
  const [open, setOpen] = React.useState(false);
  const list = getVipList();
  return h("div", { className: `dmtt-cell ${open ? "is-open" : ""}` },
    h(CallCard, { v, live, title: nameOf(v.userId, list[v.userId] || {}), avatarId: v.userId, onToggle: () => setOpen(!open) }),
    open ? h(VoiceDetail, { v, live, vipId: v.userId }) : null);
}
function VoiceList({ id, sessions: list }) {
  useTicker(30000);
  const [liveOpen, setLiveOpen] = React.useState(true);
  const [limit, setLimit] = React.useState(50);
  const live = vipVoice.get(id);
  const mine = list.filter((v) => v.userId === id);
  if (!getSettings().vipTrackVoice && !mine.length) return h(Empty, { icon: "headset", title: L("Registro de calls desligado", "Call tracking is off") }, L("Ative em Ajustes › Lista VIP.", "Turn it on in Settings › VIP list."));
  const total = mine.reduce((n, v) => n + (v.leftAt - v.joinedAt), 0);
  return h(React.Fragment, null,
    live ? h(Group, { header: L("Agora", "Now") }, h("div", { className: `dmtt-cell is-live ${liveOpen ? "is-open" : ""}` },
      h(CallCard, { v: live, live: true, title: L("Em call agora", "In a call now"), onToggle: () => setLiveOpen(!liveOpen) }),
      liveOpen ? h(VoiceDetail, { v: live, live: true, vipId: id }) : null)) : null,
    h(Companions, { id }),
    mine.length ? h("div", { className: "dmtt-sec-f dmtt-sec-f-top" }, L(`${mine.length} ${plural(mine.length, "call", "calls")} · ${fmtDur(total)} no total · toque numa call pra ver quem estava`, `${mine.length} ${plural(mine.length, "call", "calls")} · ${fmtDur(total)} total · tap a call to see who was there`)) : null,
    mine.length ? h(DayList, { items: mine.slice(0, limit), getTime: (v) => v.joinedAt, render: (v) => h(Flash, { key: `${v.joinedAt}-${v.channelId}`, isNew: (v.joinedAt || 0) > seenSnap(`vip:${id}:voice`) }, h(VoiceSessionRow, { v, vipId: id })) })
      : !live ? h(Empty, { icon: "headset", title: L("Nenhuma call ainda", "No calls yet") }) : null,
    mine.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 50) }, L("Mostrar mais", "Show more")) : null);
}

function VipAlerts({ id, toggles }) {
  useBus(profileBus);
  const [open, setOpen] = React.useState(false);
  const on = toggles.filter(([f]) => vipFlag(id, f));
  const off = toggles.filter(([f]) => !vipFlag(id, f));
  const watch = getProfileWatch();
  const watching = watch === id;
  const other = watch && watch !== id && isVip(watch) ? nameOf(watch, getVipList()[watch] || {}) : null;
  const me = nameOf(id, getVipList()[id] || {});
  const setFlag = (f, v) => { setVip(id, { [f]: v }); if (f === "notifyServers" && v) Scheduler.once("serversNow", 5000, () => checkServers()); };
  const toggleWatch = (v) => {
    if (v && other) return UI.showConfirmationModal(L("Monitorar perfil", "Watch profile"), L(`Só dá pra monitorar uma pessoa por vez. Trocar ${other} por ${me}?`, `You can only watch one person at a time. Switch from ${other} to ${me}?`), { confirmText: L("Trocar", "Switch"), cancelText: L("Cancelar", "Cancel"), onConfirm: () => setProfileWatch(id) });
    setProfileWatch(v ? id : null);
  };
  const summary = !on.length ? L("Nenhum aviso", "No alerts") : on.length === toggles.length ? L("Todos ligados", "All on") : L(`${on.length} de ${toggles.length} ligados`, `${on.length} of ${toggles.length} on`);
  const sub = [off.length && on.length ? L(`Desligados: ${off.map(([, l]) => l.toLowerCase()).join(", ")}`, `Off: ${off.map(([, l]) => l.toLowerCase()).join(", ")}`) : null, watching ? L("Monitorando o perfil", "Watching profile") : null].filter(Boolean).join(" · ");
  const footer = open ? [L("Como o aviso chega (Discord, Windows, som) fica em Ajustes › Avisos.", "How you're notified (Discord, Windows, sound) is in Settings › Notifications."), watching ? L("O perfil é conferido a cada 15 minutos.", "The profile is checked every 15 minutes.") : other ? L(`Agora monitorando o perfil de ${other}.`, `Now watching ${other}'s profile.`) : null, vipFlag(id, "notifyServers") ? L("Os servidores em comum são conferidos a cada 1 hora, então a saída aparece com o intervalo em que aconteceu.", "Shared servers are checked every hour, so a leave shows the window it happened in.") : null].filter(Boolean).join(" ") : null;
  return h(Group, { footer },
    h("div", { className: `dmtt-cell ${open ? "is-open" : ""}` },
      h("button", { className: "dmtt-row", "aria-expanded": open, onClick: () => setOpen(!open) },
        h(IconTile, { name: "bell", color: "#ff453a", size: 26 }),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Avisar quando", "Notify me when")), !open && sub ? h("span", { className: "dmtt-row-sub" }, sub) : null),
        h("span", { className: "dmtt-row-detail" }, summary),
        h("span", { className: "dmtt-chev dmtt-chev-rot" }, h(Icon, { d: ICON_CHEVRON, size: 14 })))),
    open ? toggles.map(([f, l]) => h("div", { key: f, className: "dmtt-row", style: { cursor: "pointer" }, onClick: () => setFlag(f, !vipFlag(id, f)) },
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, l)),
      h(Switch, { checked: vipFlag(id, f), onChange: (v) => setFlag(f, v), label: l }))) : null,
    open ? Object.entries(callWithOf(id)).map(([pid, x]) => h("div", { key: `cw${pid}`, className: "dmtt-row", style: { cursor: "pointer" }, onClick: () => toggleCallWith(id, pid) },
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L(`Estiver em call com ${nameOf(pid, x)}`, `They're in a call with ${nameOf(pid, x)}`))),
      h(Switch, { checked: true, onChange: () => toggleCallWith(id, pid), label: L(`Em call com ${nameOf(pid, x)}`, `In a call with ${nameOf(pid, x)}`) }))) : null,
    open ? h("div", { key: "watch", className: "dmtt-row", style: { cursor: "pointer" }, onClick: () => toggleWatch(!watching) },
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Monitorar perfil", "Watch profile")), h("span", { className: "dmtt-row-sub" }, L("Contas conectadas, bio, pronomes e banner. Uma pessoa por vez.", "Connected accounts, bio, pronouns and banner. One person at a time."))),
      h(Switch, { checked: watching, onChange: toggleWatch, label: L("Monitorar perfil", "Watch profile") })) : null);
}
function VipActivityToggle({ id }) {
  useBus(vipBus);
  const on = actOnFor(id);
  const setActs = (v) => { setVip(id, { trackActivity: !!v }); if (v) later(() => { safe(() => actBeatTick()); return syncOutbox(id); }, 300); };
  return h(Group, { footer: on ? L("Aparece na aba Atividade do Feed VIP. O Lurk também confere a atividade recente do perfil pra guardar o que a pessoa remover.", "Shows in the Feed VIP's Activity tab. Lurk also checks the profile's recent activity to keep what the person removes.") : null },
    h("div", { className: "dmtt-row", style: { cursor: "pointer" }, onClick: () => setActs(!on) },
      h(IconTile, { name: "sparkle", color: "#5865f2", size: 26 }),
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Registrar atividades", "Log activities")), h("span", { className: "dmtt-row-sub" }, L("Jogos, músicas e o que aparecer em Atividade no perfil", "Games, music and anything under Activity on the profile"))),
      h(Switch, { checked: on, onChange: (v) => setActs(v), label: L("Registrar atividades", "Log activities") })));
}
const WEEKDAYS = () => L(["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"], ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]);
function FrequencyMap({ id }) {
  useBus(freqBus);
  const { sum, weeks, total } = freqMatrix(id);
  const days = WEEKDAYS();
  const max = Math.max(...sum, 1);
  const avg = (m) => (weeks ? Math.round(m / weeks) : 0);
  return h("div", { className: "dmtt-freq" },
    h("div", { className: "dmtt-freq-head" },
      h("span", { className: "dmtt-freq-title" }, L("Frequência", "Frequency")),
      h("span", { className: "dmtt-freq-sub" }, total ? L(`últimas ${Math.min(weeks, FREQ_WEEKS)} ${plural(Math.min(weeks, FREQ_WEEKS), "semana", "semanas")}`, `last ${Math.min(weeks, FREQ_WEEKS)} ${plural(Math.min(weeks, FREQ_WEEKS), "week", "weeks")}`) : null)),
    total ? h("div", { className: "dmtt-freq-grid", role: "img", "aria-label": (() => { const hrs = hourSums(sum); const top = bestWindow(hrs, 2); const dt = Array.from({ length: 7 }, (_, d) => sum.slice(d * 24, d * 24 + 24).reduce((a, b) => a + b, 0)); return L(`Mais online entre ${top.from}h e ${top.to}h, principalmente ${WEEKDAYS()[dt.indexOf(Math.max(...dt))]}`, `Mostly online between ${top.from}:00 and ${top.to}:00, especially ${WEEKDAYS()[dt.indexOf(Math.max(...dt))]}`); })() },
      days.map((d, di) => h(React.Fragment, { key: d },
        h("span", { className: "dmtt-freq-day" }, d),
        sum.slice(di * 24, di * 24 + 24).map((m, hr) => {
          const level = m ? Math.max(0.12, m / max) : 0;
          return h("span", { key: hr, className: "dmtt-freq-cell", style: level ? { background: `rgba(35, 165, 90, ${(0.15 + level * 0.85).toFixed(2)})` } : null, title: `${d} ${pad(hr)}h · ${m ? L(`online em média ${fmtDur(avg(m) * 60000)} por semana`, `online ${fmtDur(avg(m) * 60000)} a week on average`) : L("nunca online", "never online")}` });
        }))),
      h("span", null),
      [0, 6, 12, 18, 23].map((hr) => h("span", { key: `l${hr}`, className: "dmtt-freq-hour", style: { gridColumn: `${hr + 2} / span 1` } }, `${hr}h`)))
      : h("div", { className: "dmtt-freq-empty" }, L("Ainda coletando. Vai preenchendo conforme o VIP fica online com o seu Discord aberto.", "Still collecting. It fills in as this VIP is online while your Discord is open.")));
}
const fmtClock = (ms) => { const m = Math.round((ms % DAY) / 1800000) * 30; return `${Math.floor(m / 60) % 24}h${m % 60 ? "30" : ""}`; };
const fmtMin = (m) => (m ? fmtDur(m * 60000) : "0 min");
const hrRange = (a, b) => `${a}h–${b === 0 ? 24 : b}h`;
const WEEKDAYS_FULL = () => L(["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"], ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
function HourBars({ title, sub, series, tip, empty }) {
  const totals = Array.from({ length: 24 }, (_, i) => series.reduce((a, s) => a + s.values[i], 0));
  const max = Math.max(...totals, 0);
  return h("div", { className: "dmtt-freq dmtt-freq-block" },
    h("div", { className: "dmtt-freq-head" }, h("span", { className: "dmtt-freq-title" }, title), sub ? h("span", { className: "dmtt-freq-sub" }, sub) : null),
    max ? h(React.Fragment, null,
      h("div", { className: "dmtt-hbars" }, totals.map((t, i) => h("span", { key: i, className: "dmtt-hbar", title: tip(i) },
        series.map((s) => s.values[i] ? h("span", { key: s.key, style: { height: `${(s.values[i] / max) * 100}%`, background: s.color } }) : null)))),
      h("div", { className: "dmtt-hbars-axis" }, [0, 6, 12, 18, 23].map((hr) => h("span", { key: hr, style: { gridColumn: `${hr + 1} / span 1` } }, `${hr}h`))),
      series.length > 1 ? h("div", { className: "dmtt-legend" }, series.map((s) => h("span", { key: s.key }, h("i", { style: { background: s.color } }), s.label))) : null)
      : h("div", { className: "dmtt-freq-empty" }, empty));
}
const DAYS_KEEP = 1100;
const getDays = () => Data.load(k("vipOnline")) || {};
const nextDay = (key) => startOfDay(key + DAY + 2 * 3600000);
const prevDay = (key) => startOfDay(key - DAY / 2);
const shiftDays = (key, n) => { const d = new Date(key); d.setDate(d.getDate() + n); return d.getTime(); };
const uptimeSince = () => Math.min(...getUptime().map((x) => x[0]), Infinity);
function onlineSegs(id, pres) {
  const list = pres.filter((e) => e.type === "presence" && e.userId === id).sort((a, b) => a.at - b.at);
  const out = [];
  const up = uptimeSince();
  const push = (a, b, e) => {
    const dev = e.devices || [];
    const mobile = dev.includes("mobile") && dev.length === 1;
    for (const [x, y] of seenParts(a, b)) if (y > x) out.push([x, y, mobile]);
  };
  list.forEach((e, i) => {
    if (!e.to || e.to === "offline") return;
    const next = list[i + 1];
    const lost = next && (next.from === "offline" || (next.to === "offline" && next.approx));
    if (next) { if (!lost || e.at >= up) push(e.at, next.at, e); }
    else if ((rawPresence(id)?.status || e.to) !== "offline") push(Math.max(e.at, Math.min(up, Date.now())), Date.now(), e);
  });
  return { segs: out, since: list.length ? list[0].at : null };
}
const segsMs = (segs, from, to) => segs.reduce((n, [a, b]) => n + Math.max(0, Math.min(b, to) - Math.max(a, from)), 0);
function daysFrom(segs, from) {
  const out = {};
  const now = Date.now();
  const up = uptimeSince();
  for (let key = startOfDay(from); key <= now; key = nextDay(key)) {
    const end = Math.min(nextDay(key), now);
    out[key] = { on: 0, n: 0, mob: 0, seen: up <= key ? Math.round(seenMs(key, end) / 1000) : null };
  }
  let last = null;
  for (const [a, b, mobile] of segs) {
    const fresh = last == null || a - last > 60000;
    last = b;
    for (let t = a, first = true; t < b; first = false) {
      const key = startOfDay(t), stop = Math.min(b, nextDay(key));
      const d = out[key];
      if (d) {
        d.on += stop - t;
        if (mobile) d.mob += stop - t;
        if (d.a == null) d.a = Math.round((t - key) / 1000);
        d.b = Math.round((stop - key) / 1000);
        if (fresh && first) d.n++;
      }
      t = stop;
    }
  }
  for (const d of Object.values(out)) { d.on = Math.round(d.on / 1000); d.mob = Math.round(d.mob / 1000); }
  return out;
}
function mergeDays(cur, fresh, since, force) {
  const today = startOfDay(Date.now());
  const edge = prevDay(prevDay(today));
  let changed = false;
  for (const [key, d] of Object.entries(fresh)) {
    const old = cur[key];
    if (old && ((!force && Number(key) < edge) || (Number(key) === startOfDay(since) && old.on >= d.on))) continue;
    if (d.seen == null && old?.seen != null) d.seen = old.seen;
    if (JSON.stringify(old) !== JSON.stringify(d)) { cur[key] = d; changed = true; }
  }
  return changed;
}
function updateDays(force) {
  if (!sameAccount()) return;
  const ids = Object.keys(getVipList());
  const evs = presenceEventsFor(ids);
  const all = getDays();
  let changed = false;
  for (const uid of ids) {
    const { segs, since } = onlineSegs(uid, evs);
    if (since == null) continue;
    const cur = (all[uid] ||= {});
    if (mergeDays(cur, daysFrom(segs, since), since, force)) changed = true;
    const keys = Object.keys(cur);
    if (keys.length > DAYS_KEEP) for (const x of keys.sort((a, b) => a - b).slice(0, keys.length - DAYS_KEEP)) delete cur[x];
  }
  if (changed) Data.save(k("vipOnline"), all);
}
function daysOf(id) {
  const { segs, since } = onlineSegs(id, presenceEventsFor([id]));
  const days = { ...(getDays()[id] || {}) };
  if (since != null) mergeDays(days, daysFrom(segs, since), since);
  const today = startOfDay(Date.now());
  if (!mergeOn()) {
    const live = Math.round(onlineMs(id, loadVip().events, today) / 1000);
    if (live || days[today]) days[today] = { n: 0, mob: 0, seen: null, ...days[today], on: live };
  }
  const keys = Object.keys(days).map(Number).sort((a, b) => a - b);
  const full = keys.filter((x) => x < today && (days[x].on || days[x].seen >= 1800));
  const recent = full.filter((x) => x >= shiftDays(today, -30));
  const avg = recent.length ? recent.reduce((n, x) => n + days[x].on, 0) / recent.length : null;
  const top = keys.filter((x) => days[x].on >= 60).sort((a, b) => days[b].on - days[a].on || b - a);
  const wk = weekStartOf(today), pw = shiftDays(wk, -7);
  const sum = (from, to) => keys.filter((x) => x >= from && x < to).reduce((n, x) => n + days[x].on, 0) * 1000;
  const week = sum(wk, nextDay(today));
  const prev = since != null && since <= pw ? segsMs(segs, pw, pw + (Date.now() - wk)) : keys[0] <= pw ? sum(pw, shiftDays(today, -6)) : null;
  return { days, first: keys[0] ?? null, today, avg: avg == null ? null : avg * 1000, top, week, prev };
}
const shortDur = (s) => { const m = Math.floor(s / 60); return m < 1 ? (s > 0 ? "<1m" : "0") : m < 60 ? `${m}m` : `${Math.floor(m / 60)}h${m % 60 ? pad(m % 60) : ""}`; };
const fullDur = (s) => (s >= 60 ? fmtDur(s * 1000) : s > 0 ? L("menos de 1 min", "under 1 min") : "0 min");
const clockOf = (s) => (s >= 86400 ? L("meia-noite", "midnight") : `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}`);
const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const dayText = (key, opts) => new Date(key).toLocaleDateString(dateLocale(), opts);
const longDay = (key) => { const today = startOfDay(Date.now()); const date = dayText(key, { weekday: "long", day: "numeric", month: "long", ...(new Date(key).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}) }); return key === today ? L("Hoje", "Today") : key === prevDay(today) ? L("Ontem", "Yesterday") : cap1(date); };
function DayDetail({ info, day }) {
  const d = info.days[day];
  const isToday = day === info.today;
  if (!d) return h("div", { className: "dmtt-dy-top" }, h("b", null, "—"), h("span", null, longDay(day)), h("small", null, info.first != null && day < info.first ? L("Antes de o Lurk começar a acompanhar", "Before Lurk started tracking") : L("Sem registro nesse dia", "No record for this day")));
  const diff = info.avg != null && !isToday ? d.on * 1000 - info.avg : null;
  const vs = diff == null ? null : Math.abs(diff) < 5 * 60000 ? L("na média", "about average") : diff > 0 ? L(`${fmtDur(diff)} acima da média`, `${fmtDur(diff)} above average`) : L(`${fmtDur(-diff)} abaixo da média`, `${fmtDur(-diff)} below average`);
  const mob = d.on ? Math.round((d.mob / d.on) * 100) : 0;
  const nowOn = isToday && d.b != null && Date.now() - info.today - d.b * 1000 < 60000;
  const line = d.on ? joinNodes([
    d.a ? L(`entrou ${clockOf(d.a)}`, `came on ${clockOf(d.a)}`) : L("já estava online", "already online"),
    nowOn ? L("online agora", "online now") : d.b >= 86400 ? L("virou a noite", "past midnight") : L(`saiu ${clockOf(d.b)}`, `left ${clockOf(d.b)}`),
    d.n > 1 ? L(`${d.n} vezes`, `${d.n} times`) : null,
    mob >= 5 ? L(`${mob}% no celular`, `${mob}% on mobile`) : null]) : d.seen != null && d.seen < 1800 ? L("O Lurk quase não ficou aberto nesse dia", "Lurk was barely open that day") : d.seen == null ? L("Nenhum registro de online nesse dia", "No online record for this day") : L("Não apareceu online", "Never showed up online");
  return h("div", { className: "dmtt-dy-top" },
    h("b", null, fullDur(d.on)),
    h("span", null, joinNodes([longDay(day), vs])),
    h("small", null, line));
}
function DaysCard({ id, info }) {
  const { days, today, first, top } = info;
  const [view, setView] = useNavState("daysView", "week");
  const [sel, setSel] = useNavState("daysSel", today);
  const week = weekStartOf(sel), md = new Date(sel);
  const month = new Date(md.getFullYear(), md.getMonth(), 1).getTime();
  const cells = [];
  if (view === "week") for (let i = 0; i < 7; i++) cells.push(shiftDays(week, i));
  else { const start = weekStartOf(month), end = new Date(md.getFullYear(), md.getMonth() + 1, 1).getTime(); for (let x = start; x < end || cells.length % 7; x = nextDay(x)) cells.push(x); }
  const inMonth = (x) => view === "week" || new Date(x).getMonth() === md.getMonth();
  const max = Math.max(1, ...cells.filter(inMonth).map((x) => days[x]?.on || 0));
  const lo = first ?? today;
  const go = (n) => {
    const x = view === "week" ? shiftDays(sel, 7 * n) : new Date(md.getFullYear(), md.getMonth() + n, Math.min(md.getDate(), new Date(md.getFullYear(), md.getMonth() + n + 1, 0).getDate())).getTime();
    setSel(Math.max(lo, Math.min(today, x)));
  };
  const canBack = view === "week" ? week > lo : month > lo;
  const canNext = view === "week" ? shiftDays(week, 7) <= today : new Date(md.getFullYear(), md.getMonth() + 1, 1).getTime() <= today;
  const wkNow = weekStartOf(today);
  const label = view === "month" ? cap1(dayText(month, { month: "long", year: "numeric" })) : week === wkNow ? L("Esta semana", "This week") : week === shiftDays(wkNow, -7) ? L("Semana passada", "Last week") : `${dayText(week, { day: "numeric", month: "short" })} – ${dayText(shiftDays(week, 6), { day: "numeric", month: "short" })}`.replace(/\./g, "");
  const quick = [[today, L("Hoje", "Today")], [prevDay(today), L("Ontem", "Yesterday")], [shiftDays(today, -7), L("Há 1 semana", "1 week ago")], [top[0], L("Recorde", "Record")]].filter(([x]) => x != null && x >= lo);
  const names = WEEKDAYS();
  const tip = (x) => (days[x] ? `${longDay(x)} · ${fullDur(days[x].on)}` : L(`${longDay(x)} · sem registro`, `${longDay(x)} · no record`));
  const off = (x) => x > today || x < lo;
  return h("section", { className: "dmtt-sec dmtt-dy", "aria-label": L("Tempo online por dia", "Online time by day") },
    h(Segmented, { value: view, onChange: setView, options: [["week", L("Semana", "Week")], ["month", L("Mês", "Month")]] }),
    h("div", { className: "dmtt-freq dmtt-freq-block" },
      h(DayDetail, { info, day: sel }),
      h("div", { className: "dmtt-dy-nav" },
        h("button", { disabled: !canBack, "aria-label": L("Anterior", "Previous"), onClick: () => go(-1) }, h(Icon, { d: ICON_BACK, size: 14 })),
        h("span", null, label),
        h("button", { disabled: !canNext, "aria-label": L("Próximo", "Next"), onClick: () => go(1) }, h(Icon, { d: ICON_CHEVRON, size: 14 }))),
      view === "week"
        ? h("div", { className: "dmtt-dy-week" }, cells.map((x, i) => h("button", { key: x, title: x > today ? undefined : tip(x), "aria-label": tip(x), "aria-pressed": x === sel, disabled: off(x), className: `dmtt-dy-col ${x === sel ? "is-on" : ""} ${x === today ? "is-today" : ""}`, onClick: () => setSel(x) },
          h("em", null, off(x) ? "" : days[x] ? shortDur(days[x].on) : "—"),
          h("i", null, days[x]?.on ? h("i", { style: { height: `${Math.max(3, (days[x].on / max) * 100)}%` } }) : null),
          h("span", null, names[i]), h("small", null, new Date(x).getDate()))))
        : h("div", { className: "dmtt-dy-month" }, names.map((n) => h("span", { key: n, className: "dmtt-dy-wd" }, n)),
          cells.map((x) => !inMonth(x) ? h("span", { key: x }) : h("button", { key: x, title: x > today ? undefined : tip(x), "aria-label": tip(x), "aria-pressed": x === sel, disabled: off(x), className: `dmtt-dy-cell ${x === sel ? "is-on" : ""} ${x === today ? "is-today" : ""}`, style: days[x]?.on ? { background: `rgba(35, 165, 90, ${(0.12 + 0.68 * (days[x].on / max)).toFixed(2)})` } : null, onClick: () => setSel(x) },
            h("small", null, new Date(x).getDate()), h("em", null, off(x) ? "" : days[x] ? shortDur(days[x].on) : "—")))),
      h("div", { className: "dmtt-dy-quick" }, quick.map(([x, t]) => h("button", { key: t, className: x === sel ? "is-on" : "", onClick: () => setSel(x) }, t)))),
    top.length > 2 ? h(Group, { header: L("Dias que mais ficou online", "Longest days online"), footer: L("Só conta o tempo em que o seu Discord estava aberto.", "Only counts time while your Discord was open.") }, top.slice(0, 3).map((x) => h("button", { key: x, className: "dmtt-row", onClick: () => setSel(x) },
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, longDay(x))), h("span", { className: "dmtt-row-detail" }, fullDur(days[x].on))))) : h("div", { className: "dmtt-sec-f" }, L("Só conta o tempo em que o seu Discord estava aberto.", "Only counts time while your Discord was open.")));
}
function VipRoutineScreen({ userId: id }) {
  useTicker(30000);
  useBus(freqBus, vipBus);
  const entry = getVipList()[id];
  if (!entry) return h(Empty, { icon: "star", title: L("Não está mais na Lista VIP", "No longer on your VIP list") });
  const r = routineOf(id);
  const name = nameOf(id, entry);
  const collecting = L("Ainda coletando…", "Still collecting…");
  const info = daysOf(id);
  const diff = info.prev == null ? null : info.week - info.prev;
  const diffTxt = diff == null ? "—" : Math.abs(diff) < 60000 ? L("igual", "same") : `${diff > 0 ? "+" : "−"}${fmtDur(Math.abs(diff))}`;
  const peak = r.total ? bestWindow(r.hours, 2) : null;
  const di = r.total ? r.daysTot.indexOf(Math.max(...r.daysTot)) : -1;
  const chanceList = r.chance.map((c, i) => ({ i, c })).filter((x) => x.c != null);
  const windows = [];
  if (chanceList.length >= 3) {
    const ch = r.chance.map((c) => c ?? 0);
    const used = new Set();
    for (let n = 0; n < 2; n++) {
      let best = null;
      for (let i = 0; i < 24; i++) {
        if (used.has(i) || used.has((i + 1) % 24) || r.chance[i] == null || r.chance[(i + 1) % 24] == null) continue;
        const v = (ch[i] + ch[(i + 1) % 24]) / 2;
        if (!best || v > best.v) best = { i, v };
      }
      if (!best || best.v < 0.05) break;
      for (let j = -1; j <= 2; j++) used.add((best.i + j + 24) % 24);
      windows.push(best);
    }
  }
  const talkTop = r.talk.some(Boolean) ? bestWindow(r.talk, 2) : null;
  const devTot = r.devP.reduce((a, b) => a + b, 0) + r.devM.reduce((a, b) => a + b, 0);
  const mobPct = devTot ? Math.round((r.devM.reduce((a, b) => a + b, 0) / devTot) * 100) : null;
  const row = (title, detail, key) => h("div", { key: key || (typeof title === "string" ? title : undefined), className: "dmtt-row" }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, title)), h("span", { className: "dmtt-row-detail" }, detail));
  return h(React.Fragment, null,
    h(LargeTitle, { title: L("Rotina", "Routine"), subtitle: name }),
    h(DaysCard, { id, info }),
    h(Stats, { items: [[info.avg != null ? fullDur(info.avg / 1000) : "—", L("média por dia", "daily average")], [fullDur(info.week / 1000), L("esta semana", "this week")], [diffTxt, L("vs. semana passada", "vs. last week")]] }),
    h("div", { className: "dmtt-routine-map" }, h(FrequencyMap, { id })),
    h(Group, { header: L("Hábitos", "Habits"), footer: L("A comparação com a semana passada usa o mesmo período (até este dia e hora).", "The comparison with last week covers the same period (up to this day and hour).") },
      row(L("Horário mais ativo", "Most active hours"), peak ? hrRange(peak.from, peak.to) : collecting),
      row(L("Dia mais ativo", "Most active day"), di >= 0 ? WEEKDAYS_FULL()[di] : collecting),
      row(L("Costuma entrar", "Usually comes online"), r.firstOn != null ? L(`por volta das ${fmtClock(r.firstOn)}`, `around ${fmtClock(r.firstOn)}`) : collecting),
      row(L("Costuma sair", "Usually goes offline"), r.lastOff != null ? L(`por volta das ${fmtClock(r.lastOff)}`, `around ${fmtClock(r.lastOff)}`) : collecting)),
    h(Group, { header: L("Melhor horário pra falar", "Best time to talk"), footer: L(`Chance de ${name} estar online nos horários em que você costuma estar com o Discord aberto.`, `How likely ${name} is to be online at the times you usually have Discord open.`) },
      windows.length ? windows.map((w) => row(hrRange(w.i, (w.i + 2) % 24), L(`online ${Math.round(w.v * 100)}% das vezes`, `online ${Math.round(w.v * 100)}% of the time`)))
        : h("div", { className: "dmtt-row" }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-sub" }, L("Ainda coletando. Precisa de alguns dias com o seu Discord aberto em horários diferentes.", "Still collecting. It needs a few days of your Discord being open at different times."))))),
    (() => {
      const rs = replyStats(getReplies()[id]);
      const fmt = (ms) => (ms < 60000 ? L("menos de 1 min", "under 1 min") : `~${fmtDur(ms)}`);
      return h(Group, { header: L("Conversa no privado", "DM conversation"), footer: L("Últimos 30 dias, só no privado. Aparece depois de pelo menos 3 respostas de cada lado.", "Last 30 days, DMs only. Shows up after at least 3 replies from each side.") },
        row(L(`${name} costuma responder em`, `${name} usually replies in`), rs.theirs != null ? fmt(rs.theirs) : collecting),
        row(L("Você costuma responder em", "You usually reply in"), rs.mine != null ? fmt(rs.mine) : collecting));
    })(),
    h(Group, { header: L("Online juntos", "Online together"), footer: L(`Tempo em que ${name} esteve online com o seu Discord aberto.`, `Time ${name} was online while your Discord was open.`) },
      row(L("Hoje", "Today"), fmtMin(r.togetherToday)),
      row(L("Últimos 7 dias", "Last 7 days"), fmtMin(r.togetherWeek)),
      row(L("Mais juntos", "Most together"), peak ? hrRange(peak.from, peak.to) : collecting)),
    h(HourBars, { title: L("Quando mais conversa", "When they talk the most"), sub: talkTop ? hrRange(talkTop.from, talkTop.to) : null,
      series: [{ key: "t", color: "var(--c-link)", values: r.talk }],
      tip: (i) => L(`${pad(i)}h · ${r.talk[i]} ${plural(r.talk[i], "mensagem ou digitação", "mensagens ou digitações")}`, `${pad(i)}h · ${r.talk[i]} ${plural(r.talk[i], "message or typing", "messages or typing")}`),
      empty: L("Nenhuma mensagem ou digitação registrada nas últimas 4 semanas.", "No messages or typing logged in the last 4 weeks.") }),
    h(HourBars, { title: L("PC ou celular", "Desktop or mobile"), sub: mobPct != null ? L(`${mobPct}% no celular`, `${mobPct}% on mobile`) : null,
      series: [{ key: "p", color: "#5865f2", values: r.devP, label: "PC" }, { key: "m", color: "#bf5af2", values: r.devM, label: L("Celular", "Mobile") }],
      tip: (i) => `${pad(i)}h · PC ${fmtMin(r.devP[i])} · ${L("Celular", "Mobile")} ${fmtMin(r.devM[i])}`,
      empty: L("Ainda coletando. Vai preenchendo conforme o VIP fica online com o seu Discord aberto.", "Still collecting. It fills in as this VIP is online while your Discord is open.") }));
}
function galleryItems(uid) {
  const items = [];
  const pm = getProfileMedia()[uid] || {};
  for (const field of ["avatar", "banner"]) {
    for (const e of pm[field]?.list || []) {
      if (!mediaFilePath(uid, e.file)) continue;
      items.push({ key: `${field}:${e.file}`, kind: "profile", at: e.at || Files.stat(mediaFilePath(uid, e.file))?.at || 0, a: { name: field === "banner" ? "Banner" : L("Foto de perfil", "Avatar"), local: e.file, type: `image/${extOf(e.file) || "png"}` } });
    }
  }
  for (const x of streamShotsOf(uid)) items.push({ key: `stream:${x.file}`, kind: "stream", at: x.at, stream: x.stream || x.at, place: x.place || null, a: { name: `${L("Transmissão", "Stream")} ${fmtHM(x.at)}`, local: x.file, type: "image/jpeg" } });
  for (const m of loadVip().messages) {
    if (m.userId !== uid) continue;
    (m.attachments || []).forEach((a, i) => {
      if (!a.local || !mediaFilePath(uid, a.local)) return;
      const kind = mediaKind(a);
      items.push({ key: `${m.id}:${i}`, kind: kind === "video" ? "video" : kind === "image" ? "photo" : "file", at: m.createdAt || 0, a, deleted: !!m.deletedAt });
    });
  }
  return items.sort((x, y) => y.at - x.at);
}
function streamGroups(items) {
  const map = new Map();
  for (const x of items) {
    if (!map.has(x.stream)) map.set(x.stream, { key: `s${x.stream}`, start: x.stream, place: x.place, items: [] });
    map.get(x.stream).items.push(x);
  }
  return [...map.values()].sort((a, b) => b.start - a.start).map((g) => {
    g.items.sort((a, b) => a.at - b.at);
    const n = g.items.length;
    const day = new Date(g.start);
    g.label = `${pad2(day.getDate())}/${pad2(day.getMonth() + 1)} ${fmtHM(g.start)}${g.place ? ` · ${g.place}` : ""} · ${n} ${L(plural(n, "captura", "capturas"), plural(n, "capture", "captures"))}`;
    return g;
  });
}
function VipGalleryScreen({ userId: id }) {
  useBus(mediaBus, vipBus);
  const [filter, setFilter] = useNavState("filter", "all");
  const [limit, setLimit] = React.useState(60);
  const entry = getVipList()[id];
  if (!entry) return h(Empty, { icon: "star", title: L("Não está mais na Lista VIP", "No longer on your VIP list") });
  const all = galleryItems(id);
  const count = (k2) => all.filter((x) => x.kind === k2).length;
  const list = filter === "all" ? all : all.filter((x) => x.kind === filter);
  const opts = [["all", L("Tudo", "All"), all.length || null], ["profile", L("Perfil", "Profile"), count("profile") || null], ["photo", L("Fotos", "Photos"), count("photo") || null], ["video", L("Vídeos", "Videos"), count("video") || null]];
  if (count("stream")) opts.push(["stream", L("Transmissões", "Streams"), count("stream")]);
  if (count("file")) opts.push(["file", L("Arquivos", "Files"), count("file")]);
  return h(React.Fragment, null,
    h(LargeTitle, { title: L("Galeria", "Gallery"), subtitle: nameOf(id, entry) }),
    all.length ? h(Segmented, { value: filter, onChange: (v) => { setFilter(v); setLimit(60); }, options: opts }) : null,
    list.length && filter === "stream" ? streamGroups(list.slice(0, limit)).map((g) => h("section", { key: g.key, className: "dmtt-sec" },
      h("div", { className: "dmtt-sec-h" }, g.label),
      h("div", { className: "dmtt-gallery" }, g.items.map((x) => h(MediaThumb, { key: x.key, uid: id, a: x.a })))))
    : list.length ? groupByDay(list.slice(0, limit), (x) => x.at || Date.now()).map((g) => h("section", { key: g.label, className: "dmtt-sec" },
      h("div", { className: "dmtt-sec-h" }, g.label),
      h("div", { className: "dmtt-gallery" }, g.items.map((x) => h(MediaThumb, { key: x.key, uid: id, a: x.a, deleted: x.deleted })))))
      : h(Empty, { icon: "gallery", title: L("Nada na galeria ainda", "Nothing in the gallery yet") }, L("Fotos de perfil, banners, fotos e vídeos que o Lurk salvar dessa pessoa aparecem aqui.", "Avatars, banners, photos and videos Lurk saves from this person show up here.")),
    list.length > limit ? h("button", { className: "dmtt-more", onClick: () => setLimit(limit + 60) }, L("Mostrar mais", "Show more")) : null);
}
const MONTHS = () => L(["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"], ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]);
const fmtDayMonth = (d, m, y) => L(`${d} de ${MONTHS()[m - 1]}${y ? ` de ${y}` : ""}`, `${MONTHS()[m - 1]} ${d}${y ? `, ${y}` : ""}`);
function NoteComposer({ id }) {
  const [text, setText] = React.useState("");
  const add = () => { if (!text.trim()) return; addNote(id, text); setText(""); };
  return h("div", { className: "dmtt-row dmtt-row-col" },
    h("textarea", { className: "dmtt-text dmtt-textarea", rows: 3, "aria-label": L("Nova nota", "New note"), placeholder: L("Escreva uma nota…", "Write a note…"), value: text, onChange: (e) => setText(e.target.value), onKeyDown: (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); add(); } } }),
    h("div", { className: "dmtt-row-actions" }, h("button", { className: "dmtt-btn-primary", disabled: !text.trim(), onClick: add }, L("Adicionar nota", "Add note"))));
}
function BirthdayRow({ id }) {
  const b = getDates()[id]?.birthday || null;
  const [d, setD] = React.useState(b?.d || "");
  const [m, setM] = React.useState(b?.m || "");
  const [y, setY] = React.useState(b?.y || "");
  const save = (nd, nm, ny) => {
    const dd = Number(nd), mm = Number(nm), yy = Number(ny) || null;
    if (dd && mm) setDates(id, { birthday: { d: dd, m: mm, y: yy && yy > 1900 && yy <= new Date().getFullYear() ? yy : null } });
    else if (!nd && !nm) setDates(id, { birthday: null });
  };
  return h("div", { className: "dmtt-row dmtt-row-col" },
    h("span", { className: "dmtt-row-title" }, L("Aniversário", "Birthday")),
    h("div", { className: "dmtt-date-inputs" },
      h("select", { className: "dmtt-select", "aria-label": L("Dia", "Day"), value: d, onChange: (e) => { setD(e.target.value); save(e.target.value, m, y); } }, h("option", { value: "" }, L("Dia", "Day")), Array.from({ length: 31 }, (_, i) => h("option", { key: i, value: i + 1 }, i + 1))),
      h("select", { className: "dmtt-select", "aria-label": L("Mês", "Month"), value: m, onChange: (e) => { setM(e.target.value); save(d, e.target.value, y); } }, h("option", { value: "" }, L("Mês", "Month")), MONTHS().map((name, i) => h("option", { key: i, value: i + 1 }, name))),
      h("input", { className: "dmtt-text dmtt-year", inputMode: "numeric", placeholder: L("Ano (opcional)", "Year (optional)"), value: y, onChange: (e) => setY(e.target.value.replace(/[^0-9]/g, "").slice(0, 4)), onBlur: () => save(d, m, y) }),
      b ? h("button", { className: "dmtt-link", onClick: () => { setD(""); setM(""); setY(""); setDates(id, { birthday: null }); } }, L("Limpar", "Clear")) : null));
}
function CustomDateForm({ id }) {
  const [name, setName] = React.useState("");
  const [date, setDate] = React.useState("");
  const [yearly, setYearly] = React.useState(true);
  const add = () => {
    const [yy, mm, dd] = date.split("-").map(Number);
    if (!name.trim() || !dd || !mm) return;
    const custom = [...(getDates()[id]?.custom || []), { id: Date.now().toString(36), name: name.trim().slice(0, 60), d: dd, m: mm, y: yy || null, yearly }];
    setDates(id, { custom });
    setName(""); setDate("");
  };
  return h("div", { className: "dmtt-row dmtt-row-col" },
    h("span", { className: "dmtt-row-title" }, L("Nova data", "New date")),
    h("input", { className: "dmtt-text", "aria-label": L("Nome da data", "Date name"), placeholder: L("Nome, ex.: Prova, Viagem", "Name, e.g. Exam, Trip"), value: name, onChange: (e) => setName(e.target.value) }),
    h("div", { className: "dmtt-date-inputs" },
      h("input", { className: "dmtt-text dmtt-date", type: "date", "aria-label": L("Data", "Date"), value: date, onChange: (e) => setDate(e.target.value) }),
      h("label", { className: "dmtt-check-label" }, h(Switch, { checked: yearly, onChange: setYearly, label: L("Todo ano", "Every year") }), L("Todo ano", "Every year"))),
    h("div", { className: "dmtt-row-actions" }, h("button", { className: "dmtt-btn-primary", disabled: !name.trim() || !date, onClick: add }, L("Adicionar data", "Add date"))));
}
function VipNotesScreen({ userId: id }) {
  useBus(careBus, vipBus, settingsBus);
  const entry = getVipList()[id];
  if (!entry) return h(Empty, { icon: "star", title: L("Não está mais na Lista VIP", "No longer on your VIP list") });
  const name = nameOf(id, entry);
  const notes = getNotes()[id] || [];
  const custom = getDates()[id]?.custom || [];
  const since = friendsSince(id);
  const years = since ? Math.floor((Date.now() - since) / (365.25 * DAY)) : 0;
  const when = getSettings().datesNotifyAt;
  return h(React.Fragment, null,
    h(LargeTitle, { title: L("Notas", "Notes"), subtitle: name }),
    h(Group, { header: L("Notas", "Notes"), footer: L("Só você vê. Ctrl+Enter também adiciona.", "Only you can see these. Ctrl+Enter also adds.") },
      h(NoteComposer, { id }),
      notes.map((n) => h("div", { key: n.id, className: "dmtt-row dmtt-note" },
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-note-text" }, n.text), h("span", { className: "dmtt-row-sub" }, `${fmtDateOnly(n.at)} ${fmtHM(n.at)}`)),
        h("button", { className: "dmtt-del", title: L("Apagar nota", "Delete note"), onClick: () => confirmDanger(L("Apagar nota", "Delete note"), L("Apagar esta nota?", "Delete this note?"), () => deleteNote(id, n.id)) }, h(Icon, { d: ICON_X, size: 12 }))))),
    h(Group, { header: L("Datas importantes", "Important dates"), footer: when ? L(`Você recebe um aviso no dia, às ${when}. Mude em Ajustes › Lista VIP.`, `You get a notification on the day, at ${when}. Change it in Settings › VIP list.`) : L("Você recebe um aviso no dia, ao abrir o Discord ou à meia-noite se ele já estiver aberto. Dá pra escolher um horário em Ajustes › Lista VIP.", "You get a notification on the day, when you open Discord or at midnight if it's already open. You can pick a time in Settings › VIP list.") },
      h(BirthdayRow, { id }),
      h("div", { className: "dmtt-row" }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Amigos desde", "Friends since")), since ? h("span", { className: "dmtt-row-sub" }, L("Avisa no aniversário da amizade", "Notifies on your friendship anniversary")) : null),
        h("span", { className: "dmtt-row-detail" }, since ? `${fmtDateOnly(since)}${years ? L(` · ${years} ${plural(years, "ano", "anos")}`, ` · ${years} ${plural(years, "year", "years")}`) : ""}` : L("Não são amigos no Discord", "Not friends on Discord"))),
      custom.map((c) => h("div", { key: c.id, className: "dmtt-row" },
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, c.name), h("span", { className: "dmtt-row-sub" }, `${fmtDayMonth(c.d, c.m, c.yearly ? null : c.y)}${c.yearly ? L(" · todo ano", " · every year") : ""}`)),
        h("button", { className: "dmtt-del", title: L("Apagar data", "Delete date"), onClick: () => setDates(id, { custom: custom.filter((x) => x.id !== c.id) }) }, h(Icon, { d: ICON_X, size: 12 })))),
      h(CustomDateForm, { id })));
}
function DatesTimeRow() {
  useBus(settingsBus);
  const v = getSettings().datesNotifyAt || "";
  return h("div", { className: "dmtt-row" },
    h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Horário do aviso", "Notification time"))),
    h("select", { className: "dmtt-select", "aria-label": L("Horário do aviso", "Notification time"), value: v ? "fixed" : "", onChange: (e) => setSetting("datesNotifyAt", e.target.value ? "09:00" : "") },
      h("option", { value: "" }, L("Ao abrir o Discord", "When Discord opens")), h("option", { value: "fixed" }, L("Horário fixo", "Fixed time"))),
    v ? h("input", { className: "dmtt-text dmtt-time", type: "time", "aria-label": L("Horário", "Time"), value: v, onChange: (e) => setSetting("datesNotifyAt", e.target.value || "09:00") }) : null);
}
function RemoveVipBody({ id, onPurge }) {
  const [purge, setPurge] = React.useState(false);
  const days = removedDays();
  return h("div", { style: { display: "flex", flexDirection: "column", gap: "14px", color: "var(--text-default, var(--text-normal))", fontSize: "14px", lineHeight: 1.4 } },
    h("div", null, L(`${nameOf(id, getVipList()[id] || {})} sai da Lista VIP e o histórico fica guardado por ${days} ${plural(days, "dia", "dias")} em Removidos recentemente. Se adicionar de novo nesse prazo, tudo volta.`, `${nameOf(id, getVipList()[id] || {})} leaves your VIP list and their history is kept for ${days} ${plural(days, "day", "days")} under Recently removed. Add them back in that time and everything returns.`)),
    h("label", { style: { display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer" } },
      h("input", { type: "checkbox", checked: purge, style: { marginTop: "3px", width: "16px", height: "16px", accentColor: "#ff453a" }, onChange: (e) => { setPurge(e.target.checked); onPurge(e.target.checked); } }),
      h("span", null, h("b", null, L("Apagar todo o histórico agora", "Delete all history now")), h("br"), h("span", { style: { color: "var(--text-muted)", fontSize: "13px" } }, L("Status, mensagens, calls, fotos, notas e rotina. Não dá pra desfazer.", "Status, messages, calls, photos, notes and routine. This can't be undone.")))));
}
function confirmRemoveVip(id, after) {
  const choice = { purge: false };
  UI.showConfirmationModal(L(`Remover ${nameOf(id, getVipList()[id] || {})} da Lista VIP?`, `Remove ${nameOf(id, getVipList()[id] || {})} from your VIP list?`), h(RemoveVipBody, { id, onPurge: (v) => { choice.purge = v; } }), {
    danger: true, confirmText: L("Remover", "Remove"), cancelText: L("Cancelar", "Cancel"),
    onConfirm: () => { removeVip(id, choice.purge); safe(() => after?.()); },
  });
}
function RemovedVips() {
  useBus(vipBus, settingsBus);
  useTicker(60000);
  const rem = Object.entries(getRemovedVips()).filter(([id]) => !isVip(id)).sort((a, b) => b[1].at - a[1].at);
  if (!rem.length) return null;
  const limit = removedDays() * DAY;
  return h(Group, { header: L("Removidos recentemente", "Recently removed"), footer: L("Depois do prazo, o histórico é apagado sozinho. O prazo fica em Ajustes › Lista VIP.", "After the deadline, the history is deleted on its own. You can change it in Settings › VIP list.") },
    rem.map(([id, r]) => {
      const left = Math.max(0, Math.ceil((r.at + limit - Date.now()) / DAY));
      const name = nameOf(id, r.entry || {});
      return h("div", { key: id, className: "dmtt-row" },
        h(Avatar, { userId: id, size: 30 }),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, name), h("span", { className: "dmtt-row-sub" }, left <= 1 ? L("Apaga em menos de 1 dia", "Deleted in less than a day") : L(`Apaga em ${left} dias`, `Deleted in ${left} days`))),
        h("button", { className: "dmtt-link", onClick: () => restoreVip(id) }, L("Restaurar", "Restore")),
        h("button", { className: "dmtt-link is-danger", onClick: () => confirmDanger(L(`Apagar o histórico de ${name}?`, `Delete ${name}'s history?`), L("Status, mensagens, calls, fotos, notas e rotina. Não dá pra desfazer.", "Status, messages, calls, photos, notes and routine. This can't be undone."), () => purgeVipData(id), L("Apagar", "Delete")) }, L("Apagar", "Delete")));
    }));
}
function VipPresetRows() {
  useBus(settingsBus);
  const preset = vipPreset();
  const set = (f, v) => setSetting("vipPreset", { ...preset, [f]: v });
  return h(React.Fragment, null, vipAlertList().map(([f, l]) => h("div", { key: f, className: "dmtt-row", style: { cursor: "pointer" }, onClick: () => set(f, !preset[f]) },
    h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, l)),
    h(Switch, { checked: preset[f], onChange: (v) => set(f, v), label: l }))));
}
function VipPresetApply() {
  useBus(settingsBus, vipBus);
  const count = Object.keys(getVipList()).length;
  const label = L("Usar nos VIPs que já estão na lista", "Use on people already on the list");
  const apply = () => UI.showConfirmationModal(L(`Trocar os avisos de ${count} ${plural(count, "VIP", "VIPs")}?`, `Replace the alerts of ${count} ${plural(count, "VIP", "VIPs")}?`), L("Os avisos de todas as pessoas da sua Lista VIP vão ficar iguais a esse padrão. O que você ajustou no perfil de cada uma será perdido.", "Every person on your VIP list will get these default alerts. What you set on each person's page will be lost."), {
    danger: true, confirmText: L("Trocar avisos", "Replace alerts"), cancelText: L("Cancelar", "Cancel"),
    onConfirm: () => {
      const preset = vipPreset();
      const list = getVipList();
      for (const id of Object.keys(list)) list[id] = { ...list[id], ...preset };
      Data.save(k("vip"), list);
      vipBus.emit();
      if (preset.notifyServers) Scheduler.once("serversNow", 5000, () => checkServers());
      toast(L(`Avisos de ${count} ${plural(count, "VIP trocados", "VIPs trocados")} pelo padrão`, `Alerts of ${count} ${plural(count, "VIP", "VIPs")} replaced with the defaults`), { type: "success" });
    },
  });
  return h("button", { className: "dmtt-row dmtt-row-action", onClick: apply }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, label)));
}
function exportVip(id) {
  const d = loadVip();
  const entry = getVipList()[id] || {};
  const iso = (t) => (t ? new Date(t).toISOString() : null);
  const data = {
    app: "Lurk", version: VERSION, exportedAt: iso(Date.now()),
    person: { id, name: nameOf(id, entry), username: usernameOf(id) || null, addedAt: iso(entry.addedAt) },
    status: d.events.filter((e) => e.userId === id).map((e) => ({ ...e, at: iso(e.at), until: e.until ? iso(e.until) : undefined, userId: undefined })),
    messages: d.messages.filter((m) => m.userId === id).map((m) => ({ id: m.id, server: m.guildName || null, channel: m.channelName || null, dm: !m.guildId, content: m.content, attachments: (m.attachments || []).map((a) => a.name || a.filename || a.url || null), sentAt: iso(m.createdAt), edits: (m.edits || []).map((x) => ({ at: iso(x.at), content: x.content })), deletedAt: iso(m.deletedAt) })),
    activities: (d.acts || []).filter((a) => a.userId === id).map((a) => ({ kind: a.kind, name: a.name, startedAt: iso(a.startedAt), endedAt: iso(a.endedAt), details: a.details || undefined, state: a.state || undefined, tracks: a.tracks?.length ? a.tracks.map((t) => ({ title: t.title, artist: t.artist, album: t.album, at: iso(t.at) })) : undefined, onProfile: !!a.profile, removedFromProfile: !!a.profile?.removedAt, notOnProfile: !!a.missing })),
    calls: (d.voice || []).filter((v) => v.userId === id).map((v) => ({ server: v.guildName || null, channel: v.channelName || null, joinedAt: iso(v.joinedAt), leftAt: iso(v.leftAt), limit: v.limit || null, muted: !!finalFlags(v).muted, deafened: !!finalFlags(v).deafened, streamed: !!finalFlags(v).streamed, video: !!finalFlags(v).video, people: (v.peers || []).map((p) => ({ id: p.id, name: p.name || null, username: p.username || null, joinedAt: iso(p.joinedAt), leftAt: iso(p.leftAt) })), events: (v.events || []).map((x) => ({ at: iso(x.at), flag: x.flag, on: x.on })) })),
    reactions: getVipReactions().filter((r) => r.userId === id).map((r) => ({ emoji: r.emoji?.name || null, server: r.guildName || null, channel: r.channelName || null, message: r.snippet || null, on: r.targetName || null, at: iso(r.at), removedAt: iso(r.removedAt) })),
    profileChanges: getProfileLog().filter((e) => e.userId === id).map((e) => ({ ...e, at: iso(e.at), userId: undefined })),
    typedAndQuit: getHistory().filter((r) => r.userId === id).flatMap((r) => attemptsOf(r).map((a) => ({ startedAt: iso(a.startedAt), stoppedAt: iso(a.lastTypingAt) }))),
    notes: (getNotes()[id] || []).map((n) => ({ ...n, at: iso(n.at) })),
    dates: getDates()[id] || null,
  };
  const safeName = cleanName(nameOf(id, entry), 30) || id;
  saveFile(`Lurk - ${safeName} - ${isoDay(Date.now())}.json`, JSON.stringify(data, null, 2), "application/json");
  toast(L("Histórico exportado", "History exported"), { type: "success" });
}
function vipDayItems(id, dayStart) {
  const end = dayStart + DAY;
  const inDay = (t) => t >= dayStart && t < end;
  const d = loadVip();
  const out = [];
  const snip = (t) => { const x = String(t || "").replace(/\s+/g, " ").trim(); return x.length > 90 ? `${x.slice(0, 90)}…` : x; };
  const placeOfMsg = (m) => (m.guildId ? `#${m.channelName || L("canal", "channel")}` : m.channelName ? L(`grupo ${m.channelName}`, `group ${m.channelName}`) : L("privado", "DM"));
  for (const e of d.events) {
    if (e.userId !== id || !inDay(e.at)) continue;
    if (e.type === "presence") out.push({ at: e.at, tone: e.to === "offline" ? "gray" : "green", title: PRESENCE_VERB[e.to] || e.to, sub: e.to !== "offline" ? deviceTrailText(e) : null });
    else if (e.type === "invisible") out.push({ at: e.at, tone: "gray", title: L("Visto invisível", "Seen invisible"), sub: invisViaText(e, true) });
  }
  const calls = [...(d.voice || []).filter((v) => v.userId === id)];
  const live = vipVoice.get(id);
  for (const v of calls) if (inDay(v.joinedAt)) out.push({ at: v.joinedAt, tone: "purple", title: L(`Em call por ${fmtDur(v.leftAt - v.joinedAt)}`, `In a call for ${fmtDur(v.leftAt - v.joinedAt)}`), sub: [placeLabel(v), v.peers?.length ? withN(v.peers.length) : alone()].join(" · ") });
  if (live && inDay(live.joinedAt)) out.push({ at: live.joinedAt, tone: "purple", title: L("Entrou em call e ainda está", "Joined a call and is still there"), sub: placeLabel(live) });
  for (const m of d.messages) {
    if (m.userId !== id) continue;
    if (inDay(m.createdAt)) out.push({ at: m.createdAt, tone: "blue", title: L(`Mandou mensagem em ${placeOfMsg(m)}`, `Sent a message in ${placeOfMsg(m)}`), sub: snip(m.content) || (m.attachments?.length ? L("[anexo]", "[attachment]") : null) });
    for (const ed of m.edits || []) if (inDay(ed.at)) out.push({ at: ed.at, tone: "orange", title: L(`Editou uma mensagem em ${placeOfMsg(m)}`, `Edited a message in ${placeOfMsg(m)}`), sub: snip(ed.content) });
    if (m.deletedAt && inDay(m.deletedAt)) out.push({ at: m.deletedAt, tone: "red", title: L(`Apagou uma mensagem em ${placeOfMsg(m)}`, `Deleted a message in ${placeOfMsg(m)}`), sub: snip(m.edits?.length ? m.edits[m.edits.length - 1].content : m.content) });
  }
  for (const r of getVipReactions()) {
    if (r.userId !== id) continue;
    if (inDay(r.at)) out.push({ at: r.at, tone: "orange", emoji: r.emoji, title: L("Reagiu", "Reacted"), sub: [placeLabel(r), snip(r.snippet)].filter(Boolean).join(" · ") });
    if (r.removedAt && inDay(r.removedAt)) out.push({ at: r.removedAt, tone: "red", emoji: r.emoji, title: L("Tirou a reação", "Removed the reaction"), sub: placeLabel(r) });
  }
  for (const e of getProfileLog()) {
    if (e.userId !== id || !inDay(e.at)) continue;
    const [what, detail] = profileChangeText(e);
    out.push({ at: e.at, tone: "yellow", title: what.charAt(0).toUpperCase() + what.slice(1), sub: detail || e.guildName || null });
  }
  for (const r of getHistory()) {
    if (r.userId !== id) continue;
    for (const a of attemptsOf(r)) if (inDay(a.lastTypingAt || a.startedAt)) out.push({ at: a.lastTypingAt || a.startedAt, tone: "gray", title: L("Digitou e não enviou", "Typed and didn't send"), sub: null });
  }
  return out.sort((a, b) => b.at - a.at);
}
function VipDay({ id }) {
  useBus(vipBus, reactBus, profileBus, historyBus);
  const [off, setOff] = useNavState("dayOff", 0);
  const dayStart = startOfDay(Date.now()) - off * DAY;
  const items = vipDayItems(id, dayStart);
  const online = onlineMs(id, loadVip().events, dayStart);
  return h(React.Fragment, null,
    h("div", { className: "dmtt-daynav" },
      h("button", { className: "dmtt-daybtn", "aria-label": L("Dia anterior", "Previous day"), onClick: () => setOff(off + 1) }, "‹"),
      h("span", { className: "dmtt-daynav-label" }, dayLabel(dayStart + 1), h("span", { className: "dmtt-daynav-sub" }, items.length ? L(`${items.length} ${plural(items.length, "registro", "registros")}${off === 0 && online >= 60000 ? ` · ${fmtDur(online)} online` : ""}`, `${items.length} ${plural(items.length, "entry", "entries")}${off === 0 && online >= 60000 ? ` · ${fmtDur(online)} online` : ""}`) : L("Nada registrado", "Nothing logged"))),
      h("button", { className: "dmtt-daybtn", "aria-label": L("Dia seguinte", "Next day"), disabled: off === 0, onClick: () => setOff(Math.max(0, off - 1)) }, "›")),
    items.length ? h(Group, null, items.map((it, i) => h("div", { key: `${it.at}-${i}`, className: "dmtt-row dmtt-dayrow" },
      h("span", { className: "dmtt-dayrow-time" }, fmtHM(it.at)),
      it.emoji ? h("span", { className: "dmtt-dayrow-emoji" }, h(EmojiView, { e: it.emoji })) : h("span", { className: `dmtt-daydot is-${it.tone}`, "aria-hidden": "true" }),
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title dmtt-small" }, it.title), it.sub ? h("span", { className: "dmtt-row-sub" }, it.sub) : null))))
      : h(Empty, { icon: "clock", title: off === 0 ? L("Nada hoje ainda", "Nothing today yet") : L("Nada nesse dia", "Nothing that day") }, L("Status, calls, mensagens, reações, perfil e digitação desse VIP aparecem aqui, tudo junto e em ordem.", "This VIP's status, calls, messages, reactions, profile and typing show up here, all together and in order.")));
}
function VipPersonScreen({ userId: id }) {
  useBus(vipBus, historyBus);
  useTicker(30000);
  const nav = useNav();
  const [tab, setTab] = useNavState("tab", () => (vipVoice.has(id) ? "voice" : "day"));
  const d = loadVip();
  const entry = getVipList()[id];
  const vk = (t) => `vip:${id}:${t}`;
  const tabCount = useTabSeen({
    activity: { keys: [vk("activity")], count: () => d.events.filter((e) => e.userId === id && (e.type === "presence" || e.type === "invisible") && e.at > seenSnap(vk("activity"))).length },
    messages: { keys: [vk("messages")], count: () => d.messages.filter((m) => m.userId === id && activityAt(m) > seenSnap(vk("messages"))).length },
    voice: { keys: [vk("voice")], count: () => (d.voice || []).filter((v) => v.userId === id && (v.joinedAt || 0) > seenSnap(vk("voice"))).length },
    profile: { keys: [vk("profile")], count: () => unseenProfile(seenSnap(vk("profile")), id) },
    typing: { keys: [] },
  }, tab);
  if (!entry) return h(Empty, { icon: "star", title: L("Não está mais na Lista VIP", "No longer on your VIP list") });
  const { p, friend, status } = vipStatusNow(id);
  const typing = getHistory().filter((r) => r.userId === id).sort((a, b) => b.lastTypingAt - a.lastTypingAt);
  const mine = d.messages.filter((m) => m.userId === id);
  const invis = d.events.filter((e) => e.userId === id && e.type === "invisible" && e.at >= startOfDay(Date.now())).length;
  const invAt = invisibleAt(id);
  const chips = [friend ? L("Amigo", "Friend") : friend === false ? L("Não é amigo", "Not a friend") : null, invAt ? (() => { const t = fmtSeen({ kind: "invisible", at: invAt }); return t.charAt(0).toUpperCase() + t.slice(1); })() : null, vipVoice.has(id) ? L("Em call agora", "In a call now") : p && p.status !== "offline" ? h(StatusWithDevices, { text: STATUS_PT[p.status], devices: p.devices }) : null].filter(Boolean);
  const dm = ChannelStore?.getDMFromUserId?.(id);
  const toggles = vipAlertList();
  const topt = (v, label) => { const n = tabCount(v); return [v, label, n || null, !!n]; };
  return h(React.Fragment, null,
    h(Hero, { userId: id, status, name: nameOf(id, entry), username: usernameOf(id), chips, onAvatar: () => safe(() => openProfile(id)), below: (() => { const t = safe(() => agoraOf(id, !!p && p.status !== "offline")); return t ? h("div", { className: "dmtt-agora" }, t) : null; })() },
      h(ActionButton, { icon: h(SIcon, { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", size: 18 }), label: L("Mensagem", "Message"), onClick: () => openDM(dm, id, false) }),
      h(ActionButton, { icon: h(SIcon, { d: SI.routine, size: 18 }), label: L("Rotina", "Routine"), onClick: () => nav.push({ type: "vipRoutine", userId: id }) }),
      h(ActionButton, { icon: h(SIcon, { d: SI.gallery, size: 18 }), label: L("Galeria", "Gallery"), onClick: () => nav.push({ type: "vipGallery", userId: id }) }),
      h(ActionButton, { icon: h(SIcon, { d: SI.notes, size: 18 }), label: L("Notas", "Notes"), onClick: () => nav.push({ type: "vipNotes", userId: id }) }),
      h(ActionButton, { icon: h(SIcon, { d: SI.trash, size: 18 }), label: L("Remover", "Remove"), tone: "danger", onClick: () => confirmRemoveVip(id, () => nav.pop()) })),
    h(Stats, { items: [[(() => { const ms = onlineMs(id, d.events, startOfDay(Date.now())); return ms >= 60000 ? fmtDur(ms) : L("0 min", "0 min"); })(), L("online hoje", "online today"), () => nav.push({ type: "vipRoutine", userId: id }), L("Ver o tempo por dia", "See time by day")], [mine.filter((m) => m.deletedAt).length, L("apagadas", "deleted")], [invis, L("invisível hoje", "invisible today")], [(d.voice || []).filter((v) => v.userId === id).length, "calls"]] }),
    h(VipAlerts, { id, toggles }),
    h(VipActivityToggle, { id }),
    h(Segmented, { value: tab, onChange: setTab, options: [["day", L("Dia", "Day")], topt("activity", L("Status", "Status")), topt("messages", L("Mensagens", "Messages")), topt("voice", vipVoice.has(id) ? "Calls ●" : "Calls"), topt("profile", L("Perfil", "Profile")), ["typing", L("Digitou", "Typed")]] }),
    tab === "day" ? h(VipDay, { id })
      : tab === "profile" ? h(ProfileFeed, { userId: id })
      : tab === "activity" ? h(ActivityList, { id, events: d.events })
      : tab === "messages" ? h(MessagesList, { id, messages: d.messages })
      : tab === "voice" ? h(VoiceList, { id, sessions: d.voice || [] })
      : typing.length ? h(DayList, { items: typing, getTime: (r) => r.lastTypingAt, render: (r) => h(SessionRow, { key: r.id, r, showWhere: true }) }) : h(Empty, { icon: "keyboard", title: L("Nunca digitou e apagou", "Never typed & quit") }),
    h(Group, { footer: L("Salva num arquivo tudo que o Lurk tem dessa pessoa: status, mensagens, calls, reações, perfil, digitação, notas e datas. As fotos e vídeos ficam na pasta dela, na Galeria.", "Saves everything Lurk has on this person to a file: status, messages, calls, reactions, profile, typing, notes and dates. Photos and videos stay in their folder, in the Gallery.") },
      h("button", { className: "dmtt-row dmtt-row-action", onClick: () => safe(() => exportVip(id)) }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Exportar histórico", "Export history"))))));
}

function CallsScreen() {
  useBus(callBus, settingsBus);
  useTicker(30000);
  const nav = useNav();
  const [onlyFriends, setOnlyFriends] = useNavState("onlyFriends", false);
  let totals = callTotals();
  if (onlyFriends) totals = totals.filter((t) => isFriendOf(t.id));
  const max = totals[0]?.ms || 1;
  const live = myCall.sess;
  const livePeers = live ? Object.entries(live.peers).filter(([, p]) => p.since != null).map(([id]) => ({ id, name: nameOf(id) })) : [];
  if (!getSettings().trackMyCalls && !totals.length) {
    return h(React.Fragment, null, h(LargeTitle, { title: NAMES.calls() }), h(Group, null, h(NavRow, { icon: "headset", color: "#bf5af2", title: L("Ativar registro das suas calls", "Turn on call tracking"), onClick: () => nav.push({ type: "settingsPage", id: "calls" }) })));
  }
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.calls(), subtitle: L("Quanto tempo você passou em call com cada pessoa", "How long you've spent in calls with each person") }),
    live ? h(Group, { header: L("Agora", "Now") }, h("div", { className: "dmtt-row" },
      h("span", { className: "dmtt-live-dot" }),
      h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L(`Você está em call · ${placeLabel(live)}`, `You're in a call · ${placeLabel(live)}`)), h("span", { className: "dmtt-row-sub" }, joinNodes([`${live.already ? "≥ " : ""}${fmtDur(Date.now() - live.joinedAt)}`, livePeers.length ? withN(livePeers.length) : alone()]))),
      h(PeerStack, { peers: livePeers }))) : null,
    h(Segmented, { value: onlyFriends ? "f" : "a", onChange: (v) => setOnlyFriends(v === "f"), options: [["a", L("Todos", "Everyone")], ["f", L("Só amigos", "Friends only")]] }),
    totals.length ? h(Group, null, totals.slice(0, 100).map((t, i) => h("button", { key: t.id, className: "dmtt-row", onClick: () => nav.push({ type: "callPerson", userId: t.id }) },
      h("span", { className: "dmtt-rank" }, i + 1),
      h(Avatar, { userId: t.id, url: t.avatarURL, size: 34 }),
      h("span", { className: "dmtt-row-main" },
        h("span", { className: "dmtt-row-title" }, nameOf(t.id, t)),
        h("span", { className: "dmtt-bar" }, h("span", { style: { width: `${Math.max(4, (t.ms / max) * 100)}%` } })),
        h("span", { className: "dmtt-row-sub" }, L(`${t.calls} ${plural(t.calls, "call", "calls")} · última ${relTime(t.lastAt)}`, `${t.calls} ${plural(t.calls, "call", "calls")} · last ${relTime(t.lastAt)}`))),
      h("span", { className: "dmtt-row-detail dmtt-num" }, fmtDur(t.ms)),
      h("span", { className: "dmtt-chev" }, h(Icon, { d: ICON_CHEVRON, size: 14 })))))
      : h(Empty, { icon: "headset", title: L("Nenhuma call registrada", "No calls recorded") }, L("Entre numa call com alguém e o tempo começa a contar.", "Join a call with someone and the clock starts.")));
}
function CallPersonScreen({ userId }) {
  useBus(callBus);
  const sessions = loadCalls().sessions.filter((s) => (s.peers || []).some((p) => p.id === userId));
  const t = callTotals().find((x) => x.id === userId);
  return h(React.Fragment, null,
    h(Hero, { userId, url: t?.avatarURL, name: nameOf(userId, t || {}), username: usernameOf(userId, t || {}) }),
    h(Stats, { items: [[t ? fmtDur(t.ms) : "0", L("em call juntos", "together in calls")], [t?.calls || 0, "calls"], [t ? relTime(t.lastAt) : "—", L("última", "last")]] }),
    sessions.length ? h(DayList, { items: sessions, getTime: (s) => s.joinedAt, render: (s, i) => {
      const p = s.peers.find((x) => x.id === userId);
      const others = s.peers.length - 1;
      return h("div", { key: `${s.joinedAt}-${i}`, className: "dmtt-row" },
        h("span", { className: "dmtt-tl-dot dmtt-dot-online" }),
        h("span", { className: "dmtt-row-main" },
          h("span", { className: "dmtt-row-title dmtt-num" }, `${fmtHM(s.joinedAt)} – ${fmtHM(s.leftAt)}`),
          h("span", { className: "dmtt-row-sub" }, joinNodes([placeLabel(s), L(`${fmtDur(p.ms)} juntos`, `${fmtDur(p.ms)} together`), others > 0 ? L(`+${others} ${plural(others, "pessoa", "pessoas")}`, `+${others} ${plural(others, "person", "people")}`) : null]))),
        h(PeerStack, { peers: s.peers.filter((x) => x.id !== userId) }));
    } }) : h(Empty, { icon: "headset", title: L("Sem calls registradas", "No calls recorded") }, myCall.sess?.peers?.[userId] ? L("Vocês estão em call agora. Aparece aqui quando a call terminar.", "You're in a call right now. It shows up here when it ends.") : null));
}

const sw = (id, label, note) => ({ id, label, note, type: "switch" });
const num = (id, label, min, max, step, unit, note) => ({ id, label, note, type: "number", min, max, step, unit });
const channelsRows = (prefix) => [sw(`${prefix}Toast`, L("Aviso no Discord", "In-app notification")), sw(`${prefix}Desktop`, L("Notificação do Windows", "Desktop notification")), sw(`${prefix}Sound`, L("Som", "Sound"))];
const ALERT_KEYS = ["start", "notify", "flash", "mention", "keyword", "vip", "first", "friendReq"];

function settingsPages() {
  return [
    { id: "language", title: L("Idioma", "Language"), icon: "globe", color: "#0a84ff", summary: () => ({ auto: L("Automático", "Automatic"), pt: "Português", en: "English" }[getSettings().language] || L("Automático", "Automatic")),
      sections: [{ footer: L("No automático, o Lurk usa português se o seu Discord estiver em português e inglês em qualquer outro idioma.", "On Automatic, Lurk uses Portuguese when your Discord is in Portuguese and English for any other language."),
        items: [{ id: "language", label: L("Idioma do Lurk", "Lurk language"), type: "select", options: [["auto", L("Automático", "Automatic")], ["pt", "Português (Brasil)"], ["en", "English"]] }] }] },
    { id: "alerts", title: L("Avisos", "Notifications"), icon: "bell", color: "#ff453a",
      summary: () => { const s = getSettings(); const n = ALERT_KEYS.flatMap((p) => ["Toast", "Desktop", "Sound"].map((c) => `${p}${c}`)).filter((x) => s[x] && (s.toastsEnabled || !x.endsWith("Toast"))).length; return n ? L(`${n} ligados`, `${n} on`) : L("Só registra", "Log only"); },
      sections: [
        { title: L("Geral", "General"), footer: L("Desligado: o Lurk não mostra nenhum aviso dentro do Discord (toast), nem confirmações. Notificações do Windows e sons continuam seguindo as opções abaixo.", "Off: Lurk shows no in-app notifications (toasts) at all, not even confirmations. Desktop notifications and sounds still follow the options below."), items: [sw("toastsEnabled", L("Avisos dentro do Discord", "In-app notifications"))] },
        { title: L("Começou a digitar pra você", "Started typing to you"), footer: L("Avisa no instante em que alguém começa a digitar.", "Fires the moment someone starts typing."), items: channelsRows("start") },
        { title: NAMES.typing(), items: [...channelsRows("notify"), sw("notifyEachAttempt", L("Avisar a cada tentativa", "Notify on every attempt"), L("Desligado: só na primeira vez.", "Off: only the first time."))] },
        { title: L("Digitação relâmpago", "Flash typing"), footer: L("Quando alguém aparece digitando só por um instante e manda a mensagem bem depois, sem aparecer digitando de novo. É o sinal de quem esconde a digitação e deixa escapar o primeiro aviso.", "When someone shows up typing for just a moment and sends much later without showing as typing again. That's the sign of someone hiding their typing whose first signal slipped through."), items: channelsRows("flash") },
        { title: L("Ghost ping, resposta apagada e reação", "Ghost ping, deleted reply and reaction"), items: channelsRows("mention") },
        { title: L("Palavras-chave", "Keywords"), items: channelsRows("keyword") },
        { title: NAMES.vip(), footer: L("Quais eventos avisam é escolhido no perfil de cada VIP.", "Which events notify you is set on each VIP's profile."), items: channelsRows("vip") },
        { title: L("Digitou pela 1ª vez", "First-time typer"), items: channelsRows("first") },
        { title: L("Pedido de amizade cancelado", "Canceled friend request"), items: channelsRows("friendReq") },
      ] },
    { id: "sound", title: L("Som", "Sound"), icon: "speaker", color: "#ff375f", summary: () => ({ beep: L("Bip", "Beep"), discord: L("Som do Discord", "Discord sound"), custom: L("Arquivo", "File") }[getSettings().soundSource] || L("Bip", "Beep")),
      sections: [{ items: [
        { id: "soundSource", label: L("Fonte", "Source"), type: "select", options: [["beep", L("Bip", "Beep")], ["discord", L("Som do Discord", "Discord sound")], ["custom", L("Arquivo meu", "My own file")]] },
        { id: "discordSound", label: L("Som do Discord", "Discord sound"), type: "select", options: () => DISCORD_SOUNDS.map((x) => [x, x]) },
        num("soundVolume", L("Volume", "Volume"), 0, 100, 5, "%")] }],
      custom: () => h(SoundExtras) },
    { id: "discreet", title: L("Modo discreto", "Discreet mode"), icon: "eye", color: "#636366", summary: () => (discreetActive() ? L("Ligado", "On") : L("Desligado", "Off")),
      sections: [
        { footer: L("Esconde os botões do Lurk, os contadores, a foto de quem está digitando e o \"offline há…\", e silencia os avisos. O Lurk continua registrando tudo; pra abrir, use Ajustes › Plugins.", "Hides Lurk's buttons, counters, the typing avatar and \"offline for…\", and silences notifications. Lurk keeps logging everything; open it from Settings › Plugins."),
          items: [{ ...sw("discreet", L("Modo discreto", "Discreet mode")), after: () => syncDOM() }] },
        { title: L("Automático", "Automatic"), items: [{ ...sw("discreetAuto", L("Ligar ao transmitir a tela", "Turn on while sharing my screen"), L("Liga sozinho enquanto você transmite a tela numa call e desliga quando você pra.", "Turns on while you're sharing your screen in a call and off when you stop.")), after: () => { safe(() => checkMyStream()); syncDOM(); } }] },
      ], custom: () => h(ShortcutRow) },
    { id: "focus", title: L("Modo foco", "Focus mode"), icon: "moon", color: "#5856d6", summary: () => { const st = getSettings(); return [st.focusMode ? L("Ligado", "On") : null, st.quietEnabled ? `${st.quietFrom}–${st.quietTo}` : null].filter(Boolean).join(" · ") || L("Desligado", "Off"); },
      sections: [{ footer: L("Silencia os avisos do Lurk nessas situações. Tudo continua sendo registrado.", "Silences Lurk notifications in these situations. Everything is still logged."),
        items: [sw("focusMode", L("Modo foco", "Focus mode")), sw("focusOnDnd", L("Quando eu estiver em Não perturbar", "When I'm on Do Not Disturb")), sw("focusWhilePlaying", L("Quando eu estiver jogando", "When I'm playing a game"))] },
      { title: L("Horário de silêncio", "Quiet hours"), footer: L("Nesse horário o Lurk não manda avisos, todos os dias. Tudo continua sendo registrado. Funciona mesmo com o Modo foco desligado.", "Lurk sends no alerts during these hours, every day. Everything is still logged. It works even with Focus mode off."),
        items: [sw("quietEnabled", L("Horário de silêncio", "Quiet hours")), { id: "quietHours", type: "custom", render: () => h(QuietHoursRow) }] }] },
    { id: "privado", title: NAMES.typing(), icon: "keyboard", color: "#0a84ff",
      sections: [
        { title: L("Monitorar", "Track"), items: [
          sw("trackGroupDMs", L("DMs em grupo", "Group DMs")),
          sw("trackUnknownChannels", L("DMs ocultas", "Hidden DMs"), L("DMs que você fechou ou que nunca abriu, incluindo quem não é seu amigo.", "DMs you closed or never opened, including people who aren't your friends.")),
          sw("recordPresence", L("Registrar status da pessoa", "Log the person's status"), L("Online, ausente, invisível e o dispositivo. Invisível só é confirmado pra amigos.", "Online, idle, invisible and the device. Invisible can only be confirmed for friends."))] },
        { title: L("Registro", "Logging"), footer: L("O Discord só manda o sinal de digitação a cada ~10 s, então as durações são aproximadas.", "Discord only sends the typing signal every ~10 s, so durations are approximate."), items: [
          num("mergeWindow", L("Juntar tentativas em até", "Merge attempts within"), 0, 3600, 5, "s"),
          num("minDuration", L("Ignorar digitação menor que", "Ignore typing shorter than"), 0, 600, 1, "s"),
          num("sentLaterWindow", L("Marcar \"enviou depois\" em até", "Mark \"sent later\" within"), 0, 1440, 1, "min")] },
      ] },
    { id: "mentions", title: NAMES.mentions(), icon: "at", color: "#ff9f0a",
      sections: [
        { items: [
          sw("mentionGhost", "Ghost ping", L("Te marcam e apagam, ou tiram a menção editando.", "Someone pings you and deletes it, or edits the mention out.")),
          sw("mentionReply", L("Resposta apagada", "Deleted reply")),
          sw("mentionReaction", L("Reação removida", "Removed reaction"), L("Só em mensagens que seu Discord já carregou.", "Only on messages your Discord has already loaded."))] },
        { title: L("Palavras-chave", "Keywords"), footer: L("Separe por vírgula. Ignora maiúsculas e acentos e só casa a palavra inteira (\"rank\" não pega \"ranked\").", "Separate with commas. Case- and accent-insensitive, whole words only (\"rank\" won't match \"ranked\")."), items: [
          { id: "keywords", label: L("Palavras", "Words"), type: "text", placeholder: L("sorteio, rank, live", "giveaway, rank, live") },
          sw("keywordIgnoreMuted", L("Ignorar servidores silenciados", "Ignore muted servers"))] },
      ] },
    { id: "vip", title: NAMES.vip(), icon: "star", color: "#ffcc00", summary: () => L(`${Object.keys(getVipList()).length} pessoas`, `${Object.keys(getVipList()).length} people`),
      sections: [
        { title: L("Ao adicionar um VIP", "When adding a VIP"), footer: L("Salvo na hora. Vale pra cada pessoa que você adicionar daqui pra frente, e os VIPs que você já tem não mudam.", "Saved right away. Applies to everyone you add from now on, and people already on your list don't change."), items: [
          { id: "vipPreset", type: "custom", render: () => h(VipPresetRows) }] },
        { showIf: () => Object.keys(getVipList()).length > 0, footer: L("Opcional. Troca os avisos de todos os VIPs atuais por esse padrão, inclusive o que você ajustou em cada um.", "Optional. Replaces the alerts of everyone already on your list with these defaults, including what you set for each person."), items: [
          { id: "vipPresetApply", type: "custom", render: () => h(VipPresetApply) }] },
        { title: L("Removidos", "Removed"), footer: L("Quem sai da Lista VIP fica em Removidos recentemente por esse tempo. Se adicionar de novo nesse prazo, todo o histórico volta. Depois disso, ele é apagado.", "People removed from your VIP list stay under Recently removed for this long. Add them back in that time and their whole history returns. After that, it's deleted."), items: [
          num("vipRemovedDays", L("Guardar o histórico por", "Keep history for"), 1, 365, 1, L("dias", "days"))] },
        { title: L("Servidores", "Servers"), items: [
          { ...sw("vipTrackServers", L("Digitou e apagou nos servidores", "Typed & quit in servers"), L("Experimental e com risco. Fica desligado por padrão.", "Experimental and risky. Off by default.")), after: (v) => v && scheduleSubscribe(),
            confirmOn: { title: () => L("Digitou e apagou nos servidores", "Typed & quit in servers"), confirm: () => L("Ligar mesmo assim", "Turn on anyway"),
              text: () => L("Pra ver quem digita nos servidores, o Lurk pede ao Discord, a cada 2 minutos, a digitação de todos os servidores em comum com seus VIPs. O Discord não faz isso sozinho: pode parecer automação e, no pior caso, levar a restrições na conta. As mensagens nos servidores continuam sendo salvas sem isso.", "To see who types in servers, Lurk asks Discord every 2 minutes for typing in every server you share with your VIPs. Discord doesn't do this on its own: it can look like automation and, at worst, lead to restrictions on your account. Server messages are still saved without it.") } },
          { ...sw("vipSubscribeTyping", L("Acompanhar todos os servidores em comum", "Watch all shared servers"), L("Experimental. Sem isto o Discord só avisa digitação dos servidores que você abriu.", "Experimental. Without it, Discord only reports typing in servers you've opened.")), after: (v) => v && scheduleSubscribe(), showIf: (st) => st.vipTrackServers },
          sw("vipRecordMessages", L("Registrar mensagens", "Log messages"), L("Texto e anexos, incluindo editadas e apagadas.", "Text and attachments, including edits and deletions.")),
          sw("vipRecordDMs", L("Incluir mensagens no privado", "Include DMs"))] },
        { title: L("Fotos e vídeos", "Photos and videos"), footer: L("Fotos, vídeos e anexos dos VIPs ficam na pasta LurkMedia, uma pasta por pessoa. Quando passa do limite, os mais antigos saem primeiro. Fotos de perfil e banners têm limite próprio, guardam todo o histórico e a atual nunca é apagada.", "VIPs' photos, videos and attachments go in the LurkMedia folder, one folder per person. Over the limit, the oldest go first. Avatars and banners have their own limit, keep their full history and the current one is never deleted."), items: [
          { ...sw("mediaSave", L("Salvar fotos e vídeos", "Save photos and videos")), after: (v) => v && safe(() => checkIdentities(false)) },
          { ...num("mediaMaxTotalMB", L("Tamanho máximo da pasta", "Maximum folder size"), 100, 50000, 100, "MB"), after: () => scheduleMediaLimit() },
          num("mediaMaxFileMB", L("Tamanho máximo por arquivo", "Maximum size per file"), 1, 500, 5, "MB"),
          { ...num("mediaMaxProfileMB", L("Limite de fotos de perfil e banners", "Avatar and banner limit"), 50, 10000, 50, "MB"), after: () => scheduleMediaLimit() },
          { id: "mediaFolder", type: "custom", render: () => h(MediaFolderRow) }] },
        { title: L("Datas importantes", "Important dates"), footer: L("Aniversários e datas que você anota nas Notas de cada VIP. Por padrão, o aviso sai ao abrir o Discord ou à meia-noite se ele já estiver aberto.", "Birthdays and dates you add in each VIP's Notes. By default the notification fires when you open Discord, or at midnight if it's already open."), items: [
          { id: "datesNotifyAt", type: "custom", render: () => h(DatesTimeRow) }] },
        { title: L("Última vez online", "Last online"), footer: L("Aparece embaixo do nome dos VIPs. Só conta o que o Lurk viu com o seu Discord aberto.", "Shows under your VIPs' names. Only counts what Lurk saw while your Discord was open."), items: [
          { ...sw("vipLastSeen", L("Mostrar última vez online", "Show last online")), after: () => syncDOM() },
          { id: "vipLastSeenMode", label: L("Mostrar", "Show"), type: "select", options: [["offline", L("Só quando estiver offline", "Only when offline")], ["both", L("Offline e online", "Offline and online")]], after: () => syncDOM() },
          { ...sw("vipLastSeenDMs", L("Na lista de mensagens diretas", "In the direct messages list")), after: () => syncDOM() },
          { ...sw("vipLastSeenHeader", L("No topo da conversa aberta", "At the top of the open conversation")), after: () => syncDOM() },
          { ...sw("vipLastSeenMembers", L("Na lista de membros dos servidores", "In server member lists")), after: () => syncDOM() }] },
        { title: "Calls", items: [sw("vipTrackVoice", L("Registrar calls dos VIPs", "Log VIP calls"), L("Canal, quem estava, quanto tempo, mute e transmissão.", "Channel, who was there, how long, mute and screen share.")), sw("vipStreamShots", L("Salvar prévias das transmissões", "Save stream previews"), L("Guarda na galeria as prévias que o Discord gera enquanto o VIP transmite. Só funciona onde o Discord libera a prévia pra sua conta.", "Keeps the previews Discord makes while a VIP streams in the gallery. Only works where Discord offers previews to your account."))] },
        { title: L("Outras contas", "Other accounts"), footer: L("Usa o que o Lurk registrou nas suas outras contas e no Discord PTB ou Canary pra cobrir os horários em que este Discord estava fechado. Vale pros status de quem é VIP aqui.", "Uses what Lurk logged on your other accounts and on Discord PTB or Canary to cover the times this Discord was closed. Applies to the status of your VIPs here."), items: [
          { ...sw("vipMergeOthers", L("Juntar histórico das outras contas", "Merge history from other accounts")), after: () => { vipBus.emit(); later(updateDailySummary, 500); later(() => updateDays(true), 700); } },
        ] },
        { title: L("Atividades", "Activities"), footer: L("Liga por VIP, no perfil dele em Registrar atividades. Aqui você escolhe o que entra.", "Turn it on per VIP, in their profile under Log activities. Here you pick what's logged."), items: [
          sw("vipActGames", L("Jogos", "Games")),
          sw("vipActMusic", L("Músicas", "Music")),
          sw("vipActOther", L("Outros (assistindo, transmitindo)", "Other (watching, streaming)")),
        ] },
      ], custom: () => h(VipAddById, null) },
    { id: "calls", title: NAMES.calls(), icon: "headset", color: "#bf5af2",
      sections: [
        { items: [sw("trackMyCalls", L("Contar tempo em call com cada pessoa", "Track call time with each person"))] },
      ] },
    { id: "platform", title: L("Dispositivo", "Device"), icon: "globe", color: "#30b0c7", summary: () => (getSettings().platShow ? L("Ligado", "On") : L("Desligado", "Off")),
      sections: [
        { footer: L("Mostra em qual dispositivo a pessoa está conectada: PC, celular, navegador ou console. Vale pra qualquer pessoa e sempre aparece no botão direito dela. Só funciona pra quem o Discord manda o status: amigos e membros de servidores em comum.", "Shows which device someone is connected on: desktop, mobile, browser or console. Works for anyone and always shows in their right-click menu. Only for people whose status Discord sends you: friends and members of shared servers."), items: [
          { ...sw("platShow", L("Mostrar o dispositivo ao lado do nome", "Show the device next to the name")), after: () => syncDOM() },
          { ...sw("platDMs", L("Na lista de mensagens diretas", "In the direct messages list")), showIf: (st) => st.platShow, after: () => syncDOM() },
          { ...sw("platMembers", L("Na lista de membros dos servidores", "In server member lists")), showIf: (st) => st.platShow, after: () => syncDOM() },
          { ...sw("platHeader", L("No topo da conversa aberta", "At the top of the open conversation")), showIf: (st) => st.platShow, after: () => syncDOM() },
        ] },
      ] },
    { id: "historico", title: NAMES.snipe(), icon: "clock", color: "#ff453a",
      sections: [
        { footer: L("Mostra o que as pessoas da Lista VIP apagam ou editam, no privado e nos servidores. Usa o registro de mensagens da Lista VIP.", "Shows what people on your VIP list delete or edit, in DMs and servers. Uses the VIP list's message logging."), items: [{ ...sw("showSnipeButton", L("Botão de histórico no topo", "History button in the top bar")), after: () => syncDOM() }] },
      ] },
    { id: "barra", title: L("Barra de servidores", "Server sidebar"), icon: "sidebar", color: "#5e5ce6",
      sections: [{ footer: L("A foto de quem está digitando aparece no topo das DMs, abaixo do botão do Discord, com o indicador por cima.", "The typer's avatar shows at the top of your DMs, below the Discord button, with the typing indicator on top."), items: [
        { ...sw("showGuildBarAvatar", L("Mostrar quem está digitando", "Show who's typing")), after: () => syncDOM() },
        sw("hideWhenChannelOpen", L("Esconder se a DM já estiver aberta", "Hide if the DM is already open")),
        { id: "spinnerType", label: L("Indicador", "Indicator"), type: "select", options: () => SPINNER_TYPES.map((t) => [t, t]) }] }] },
    { id: "button", title: L("Botões e contador", "Buttons & badge"), icon: "button", color: "#636366",
      sections: [{ items: [
        { ...sw("showToolbarButton", L("Botão do Lurk no topo", "Lurk button in the top bar")), after: () => syncDOM() },
        { ...sw("showBadge", L("Contador de novidades", "Unread badge")), after: () => updateBadge() },
        { ...sw("showSnipeButton", L("Botão de histórico (apagadas e editadas)", "History button (deleted & edited)")), after: () => syncDOM() },
        { id: "lurkIcon", label: L("Ícone do Lurk", "Lurk icon"), type: "select", options: [["ghost", L("Fantasminha", "Ghost")], ["ninja", L("Máscara ninja", "Ninja mask")], ["eye", L("Olho", "Eye")]], after: () => syncDOM() }] }] },
    { id: "health", title: L("Saúde do Lurk", "Lurk health"), icon: "shield", color: "#30d158", summary: () => { const n = healthFailing().length; return n ? L(`${n} com problema`, `${n} with a problem`) : L("Tudo certo", "All good"); }, sections: [], custom: () => h(HealthList) },
    { id: "ignored", title: L("Ignorados", "Ignored"), icon: "ban", color: "#8e8e93", summary: () => { const ig = getIgnored(); const n = Object.keys(ig.users).length + Object.keys(ig.channels).length + Object.keys(ig.guilds).length; return n ? String(n) : L("Nenhum", "None"); }, sections: [], custom: () => h(IgnoredList) },
    { id: "friends", title: NAMES.friends(), icon: "personBell", color: "#34c759", summary: () => (getSettings().friendsEnabled ? L("Ligado", "On") : L("Desligado", "Off")),
      sections: [
        { footer: L("Mostra um botão no topo com os pedidos de amizade pendentes, quem te removeu da lista de amigos e quem desistiu de falar com você. Não manda aviso dos pedidos, só o contador vermelho.", "Adds a top bar button with your pending friend requests, who removed you as a friend and who gave up reaching you. No notifications for requests, just the red counter."),
          items: [{ ...sw("friendsEnabled", L("Ativar Solicitações", "Turn on Requests")), after: (v) => { if (v) { safe(() => initFriends()); if (getSettings().friendReqTrack) safe(() => initPendingReqs()); safe(() => initOutgoingReqs()); } syncDOM(); } }] },
        { title: NAMES.contacts(), items: [
        sw("firstContactTrack", L("Digitou pela 1ª vez", "First-time typers"), L("Alguém que nunca falou com você digitou e parou sem enviar. Quem envia a mensagem não entra (evita bots).", "Someone who never talked to you typed and stopped without sending. People who do send aren't listed (keeps bots out).")),
        sw("sentReqTrack", L("Pedidos enviados e recusados", "Sent and declined requests"), L("Mostra os pedidos que você mandou e avisa quando alguém recusa. Os que você cancela não entram.", "Shows the requests you sent and tells you when someone declines. Ones you cancel aren't listed.")),
        { ...sw("friendReqTrack", L("Pedidos de amizade cancelados", "Canceled friend requests"), L("Quem te manda pedido e retira. Suas recusas não entram.", "Someone sends you a request and takes it back. Requests you decline aren't listed.")), after: (v) => v && initPendingReqs() }] },
        { title: L("Etiquetas", "Tags"), footer: L("\"Possível bot\": conta nova, sem amigos em comum, sem contas conectadas e sem Nitro. As etiquetas não escondem ninguém; pra isso use o Filtro anti-spam.", "\"Possible bot\": a new account with no mutual friends, no connected accounts and no Nitro. Tags don't hide anyone; use the Spam filter for that."),
          items: [num("friendsNewDays", L("\"Conta nova\" até", "\"New account\" up to"), 1, 3650, 1, L("dias", "days")), num("friendsBotDays", L("\"Possível bot\" até", "\"Possible bot\" up to"), 1, 3650, 1, L("dias", "days"))] },
      ] },
    { id: "storage", title: L("Armazenamento", "Storage"), icon: "storage", color: "#30b0c7", summary: () => { const n = getArchives().length; return n ? L(`${n} ${plural(n, "arquivo", "arquivos")}`, `${n} ${plural(n, "archive", "archives")}`) : ""; },
      sections: [
        { title: L("Mensagens dos VIPs", "VIP messages"), footer: L(`Ao passar do limite, a metade mais antiga vai pra o arquivo morto (pasta ${ARCHIVE_DIR}). Nada é apagado. Links de anexos do Discord expiram depois de um tempo.`, `When the limit is reached, the oldest half moves to the archive (${ARCHIVE_DIR} folder). Nothing is deleted. Discord attachment links expire after a while.`),
          items: [{ ...num("vipMaxMessages", L("Guardar até", "Keep up to"), 200, 20000, 100, L("mensagens", "messages")), after: () => safe(() => enforceLimits()) }] },
        { title: L("Apagados ao passar do limite", "Deleted past the limit"), footer: L("Os mais antigos são apagados sozinhos. O tempo total em call com cada pessoa é guardado pra sempre.", "The oldest entries are deleted automatically. Your total call time with each person is kept forever."),
          items: [
            { ...num("maxEntries", NAMES.typing(), 50, 20000, 50, L("registros", "records")), after: () => safe(() => enforceLimits()) },
            { ...num("vipMaxEvents", L("Status dos VIPs", "VIP statuses"), 100, 20000, 100, L("registros", "records")), after: () => safe(() => enforceLimits()) },
            { ...num("vipMaxActs", L("Atividades dos VIPs", "VIP activities"), 200, 20000, 100, L("registros", "records")), after: () => safe(() => enforceLimits()) },
            { ...num("vipMaxVoice", L("Calls dos VIPs", "VIP calls"), 50, 5000, 50, "calls"), after: () => safe(() => enforceLimits()) },
            { ...num("mentionMax", NAMES.mentions(), 100, 20000, 100, L("registros", "records")), after: () => safe(() => enforceLimits()) },
            { ...num("callMaxSessions", L("Detalhes das suas calls", "Your call details"), 50, 20000, 50, "calls"), after: () => safe(() => enforceLimits()) }] },
      ], custom: () => h(StorageArchiveLink) },
    { id: "updates", title: L("Atualizações", "Updates"), icon: "refresh", color: "#34c759", summary: () => VERSION,
      sections: [
        { title: L("Depois de atualizar", "After updating"), footer: L("O Lurk procura e instala versões novas sozinho ao abrir o Discord e a cada 6 horas, pra que correções cheguem a todo mundo.", "Lurk finds and installs new versions on its own when Discord starts and every 6 hours, so fixes reach everyone."), items: [{ id: "changelogMode", label: L("Novidades da versão", "What's new"), type: "select", options: [["ask", L("Perguntar se quero ver", "Ask me")], ["always", L("Mostrar sempre", "Always show")], ["never", L("Não mostrar", "Don't show")]] }] },
      ], custom: () => h(UpdateSection) },
    { id: "backup", title: "Backup", icon: "archive", color: "#32ade6", summary: () => { const b = getBackups()[0]; return b ? relTime(b.at) : L("Nenhum", "None"); },
      sections: [{ items: [sw("backupEnabled", L("Backup automático", "Automatic backup")), num("backupDays", L("A cada", "Every"), 1, 60, 1, L("dias", "days")), num("backupKeep", L("Guardar", "Keep"), 1, 10, 1, L("cópias", "copies"))] }], custom: () => h(BackupSection) },
  ];
}
const SETTINGS_GROUPS = [["language", "alerts", "sound", "focus", "discreet"], ["privado", "mentions", "friends", "vip", "historico", "calls", "platform"], ["barra", "button", "ignored", "storage", "backup", "updates", "health"]];

function SettingsScreen() {
  useBus(settingsBus, vipBus, backupBus, historyBus);
  const nav = useNav();
  const [q, setQ] = React.useState("");
  const pages = settingsPages();
  const query = normalize(q.trim());
  let results = null;
  if (query) {
    results = [];
    for (const page of pages) {
      if (normalize(page.title).includes(query)) results.push({ page, item: null });
      for (const sec of page.sections) for (const item of sec.items) {
        if (normalize(`${txt(item.label)} ${txt(item.note) || ""} ${sec.title || ""}`).includes(query)) results.push({ page, sec, item });
      }
    }
  }
  return h(React.Fragment, null,
    h(LargeTitle, { title: NAMES.settings() }),
    h(Search, { value: q, onChange: setQ, placeholder: L("Buscar ajuste", "Search settings") }),
    results
      ? (results.length
        ? h(Group, { header: L(`${results.length} ${plural(results.length, "resultado", "resultados")}`, `${results.length} ${plural(results.length, "result", "results")}`) }, results.map(({ page, sec, item }, i) => item
            ? h("div", { key: i, className: "dmtt-search-hit" }, h("div", { className: "dmtt-crumb" }, [page.title, sec?.title].filter(Boolean).join(" › ")), h(SettingRow, { item }))
            : h(NavRow, { key: i, icon: page.icon, color: page.color, title: page.title, onClick: () => nav.push({ type: "settingsPage", id: page.id }) })))
        : h(Empty, { icon: "search", title: L("Nenhum ajuste encontrado", "No settings found") }))
      : SETTINGS_GROUPS.map((ids, gi) => h(Group, { key: gi }, ids.map((id) => {
          const page = pages.find((p) => p.id === id);
          return h(NavRow, { key: id, icon: page.icon, color: page.color, title: page.title, detail: page.summary?.() || null, onClick: () => nav.push({ type: "settingsPage", id }) });
        }))),
    !results ? h("div", { className: "dmtt-version" }, `Lurk ${VERSION}`) : null);
}
function SettingsPageScreen({ id }) {
  useBus(settingsBus);
  const page = settingsPages().find((p) => p.id === id);
  if (!page) return null;
  return h(React.Fragment, null,
    h(LargeTitle, { title: page.title }),
    page.sections.filter((sec) => !sec.showIf || sec.showIf()).map((sec, i) => h(Group, { key: i, header: sec.title, footer: sec.footer }, sec.items.filter((item) => !item.showIf || item.showIf(getSettings())).map((item) => h(SettingRow, { key: item.id + i, item })))),
    page.custom ? page.custom() : null);
}

function SoundExtras() {
  useBus(settingsBus);
  const [file, setFile] = React.useState(() => getCustomSound());
  const inputRef = React.useRef(null);
  const pick = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) { toast(L("Arquivo muito grande (máx. 2 MB).", "File too large (max 2 MB)."), { type: "error" }); return; }
    const reader = new FileReader();
    reader.onload = () => {
      const data = { name: f.name, data: reader.result };
      RawData.save(SOUND_FILE, "file", data);
      setFile(data);
      if (getSettings().soundSource !== "custom") setSetting("soundSource", "custom");
      toast(L(`Som "${f.name}" salvo`, `Sound "${f.name}" saved`), { type: "success" });
    };
    reader.readAsDataURL(f);
  };
  return h(React.Fragment, null,
    h(Group, { header: L("Arquivo de áudio", "Audio file"), footer: L("MP3, WAV ou OGG de até 2 MB.", "MP3, WAV or OGG up to 2 MB.") },
      h(NavRow, { title: file ? file.name : L("Escolher arquivo…", "Choose file…"), detail: file ? L("Trocar", "Change") : null, onClick: () => inputRef.current?.click() }),
      file ? h(NavRow, { title: L("Remover arquivo", "Remove file"), danger: true, onClick: () => { try { RawData.delete(SOUND_FILE, "file"); } catch {} setFile(null); } }) : null),
    h("input", { ref: inputRef, type: "file", accept: "audio/*", style: { display: "none" }, onChange: pick }),
    h("div", { className: "dmtt-center" }, h("button", { className: "dmtt-btn-primary", onClick: playSound }, h(SIcon, { d: SI.speaker, size: 15 }), L("Testar som", "Test sound"))));
}
function UpdateSection() {
  const nav = useNav();
  const [, force] = React.useState(0);
  React.useEffect(() => updateBus.sub(() => force((n) => n + 1)), []);
  const status = updater.checking ? L("Procurando…", "Checking…")
    : updater.error ? L("Erro ao procurar", "Check failed")
    : updater.latest && cmpVer(updater.latest, VERSION) > 0 ? L(`Instalando ${updater.latest}`, `Installing ${updater.latest}`)
    : updater.lastCheck ? L("Em dia", "Up to date") : "";
  return h(React.Fragment, null,
    h(Group, { footer: updater.lastCheck ? L(`Última busca: ${relTime(updater.lastCheck)}`, `Last checked: ${relTime(updater.lastCheck)}`) : null },
      h(NavRow, { title: L(`Versão instalada: ${VERSION}`, `Installed version: ${VERSION}`), detail: status }),
      h(NavRow, { title: L("Procurar atualização agora", "Check for updates now"), onClick: () => checkForUpdate(true) }),
      h(NavRow, { title: L("Ver novidades desta versão", "See what's new in this version"), onClick: () => nav.push({ type: "changelog", from: CHANGELOG[1]?.version || null }) }),
      h(NavRow, { title: L("Página do Lurk no GitHub", "Lurk on GitHub"), onClick: () => window.open(`https://github.com/${REPO}`, "_blank") })));
}
const backupSizes = new WeakMap();
function BackupSection() {
  useBus(backupBus);
  const inputRef = React.useRef(null);
  const list = getBackups();
  const size = (b) => { if (!backupSizes.has(b)) backupSizes.set(b, JSON.stringify(b).length); const n = backupSizes.get(b); return n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`; };
  const confirmRestore = (b, origin) => confirmDanger(L("Restaurar backup", "Restore backup"),
    L(`Restaurar o backup de ${fmtDate(b.at).slice(0, 16)}${origin ? ` (${origin})` : ""}? Os dados atuais serão substituídos; antes disso o Lurk guarda uma cópia do estado atual.`, `Restore the backup from ${fmtDate(b.at).slice(0, 16)}${origin ? ` (${origin})` : ""}? Your current data will be replaced; Lurk saves a copy of it first.`),
    () => { try { restoreBackup(b); toast(L("Backup restaurado", "Backup restored"), { type: "success" }); } catch (e) { toast(String(e.message || e), { type: "error" }); } }, L("Restaurar", "Restore"));
  const pick = (e) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { try { confirmRestore(JSON.parse(r.result), f.name); } catch { toast(L("Arquivo inválido.", "Invalid file."), { type: "error" }); } };
    r.readAsText(f);
  };
  return h(React.Fragment, null,
    h(Group, { header: L("Cópias guardadas", "Saved copies"), footer: list.length ? null : L("Nenhum backup ainda.", "No backups yet.") },
      list.map((b) => h(NavRow, { key: b.at, title: fmtDate(b.at).slice(0, 16), subtitle: L(`${size(b)} · ${(b.data?.history || []).length} registros · ${(b.data?.mentions || []).length} menções`, `${size(b)} · ${(b.data?.history || []).length} records · ${(b.data?.mentions || []).length} mentions`), detail: L("Restaurar", "Restore"), onClick: () => confirmRestore(b) }))),
    h(Group, null,
      h(NavRow, { title: L("Fazer backup agora", "Back up now"), onClick: () => { runBackup(true); toast(L("Backup feito", "Backup done"), { type: "success" }); } }),
      h(NavRow, { title: L("Exportar arquivo…", "Export file…"), onClick: () => saveFile(`Lurk-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(collectBackup()), "application/json") }),
      h(NavRow, { title: L("Importar arquivo…", "Import file…"), onClick: () => inputRef.current?.click() })),
    h("input", { ref: inputRef, type: "file", accept: ".json,application/json", style: { display: "none" }, onChange: pick }));
}
function ignoredChannelInfo(id, x) {
  const ch = safe(() => ChannelStore?.getChannel?.(id));
  if (!ch) return { label: x.label || id, sub: L("Canal", "Channel"), icon: "hash" };
  if (!ch.guild_id) return { label: channelLabel(ch) || x.label, sub: L("Grupo", "Group"), icon: "userPlus" };
  const g = safe(() => GuildStore?.getGuild?.(ch.guild_id)?.name) || "";
  const voice = ch.type === 2 || ch.type === 13;
  const cat = ch.type === 4;
  return { label: voice || cat ? ch.name : `#${ch.name}`, sub: [voice ? L("Canal de voz", "Voice channel") : cat ? L("Categoria", "Category") : L("Canal", "Channel"), g].filter(Boolean).join(" · "), icon: voice ? "headset" : "hash" };
}
function healthChecks() {
  const fn = (o, ...keys) => !!o && keys.every((key) => typeof o[key] === "function");
  const s = getSettings();
  return [
    { id: "events", bad: true, ok: fn(Dispatcher, "subscribe"), label: L("Eventos do Discord", "Discord events"), detail: L("Digitou e apagou, mensagens, reações e calls", "Typed & quit, messages, reactions and calls") },
    { id: "presence", bad: true, ok: fn(PresenceStore, "getStatus"), label: L("Status das pessoas", "People's status"), detail: L("Online, offline há… e visto invisível", "Online, offline for… and seen invisible") },
    { id: "voice", bad: true, ok: fn(VoiceStateStore, "getVoiceStateForUser") && fn(VoiceStateStore, "getVoiceStatesForChannel"), label: "Calls", detail: L("Calls dos VIPs e Tempo em call", "VIP calls and Call time") },
    { id: "relations", bad: true, ok: !!RelationshipStore && (fn(RelationshipStore, "getMutableRelationships") || fn(RelationshipStore, "getRelationships")), label: NAMES.friends(), detail: L("Pedidos de amizade e quem te removeu", "Friend requests and who removed you") },
    { id: "early", ok: health.early, label: L("Apagadas e editadas", "Deleted and edited"), detail: L("Ver antes de outros plugins esconderem", "Seen before other plugins hide them") },
    { id: "messages", ok: fn(MessageStore, "getMessage"), label: L("Ler mensagens", "Reading messages"), detail: L("Texto das mensagens reagidas, respondidas e apagadas", "Text of reacted, replied and deleted messages") },
    { id: "rest", ok: !!RestAPI, label: L("Consultas ao Discord", "Discord lookups"), detail: L("Perfil, servidores em comum e monitorar perfil", "Profile, shared servers and watch profile") },
    { id: "relActions", ok: !!RelationshipActions || !!RestAPI, label: L("Responder pedidos", "Answering requests"), detail: L("Aceitar, recusar e cancelar pedidos", "Accept, decline and cancel requests") },
    { id: "profile", ok: !!UserProfileModal, label: L("Abrir perfil", "Opening profiles"), detail: L("Sem isso, o Lurk abre a conversa no lugar", "Without it, Lurk opens the DM instead") },
    { id: "nav", ok: !!transitionTo, label: L("Ir pra mensagem", "Jumping to messages"), detail: L("Ir pra mensagem e abrir canal", "Jump to message and open channel") },
    { id: "dm", ok: fn(PrivateChannelActions, "openPrivateChannel"), label: L("Abrir conversa", "Opening DMs"), detail: L("Botões de mensagem e cards clicáveis", "Message buttons and clickable cards") },
    { id: "menus", ok: fn(ContextMenu, "patch") && health.menus >= 4, label: L("Menus do botão direito", "Right-click menus"), detail: L("Lista VIP, ignorar e atalhos nos menus", "VIP list, ignore and menu shortcuts") },
    { id: "files", ok: !!safe(() => Files.exists(BdApi.Plugins.folder)), label: L("Arquivos", "Files"), detail: L("Fotos e vídeos salvos, mensagens antigas e backup", "Saved photos and videos, old messages and backup") },
    { id: "net", ok: !!safe(() => typeof BdApi.Net?.fetch === "function"), label: L("Downloads", "Downloads"), detail: L("Salvar mídia e baixar atualizações", "Saving media and downloading updates") },
    { id: "crypto", bad: true, ok: !!globalThis.crypto?.subtle, label: L("Atualizações", "Updates"), detail: L("Conferir e instalar versões novas", "Checking and installing new versions") },
    ...(s.vipTrackServers ? [{ id: "gateway", ok: fn(GatewayModule, "getSocket"), label: L("Digitação nos servidores", "Typing in servers"), detail: L("Digitou e apagou nos servidores", "Typed & quit in servers") }] : []),
    { id: "sound", ok: !!SoundUtils, label: L("Sons", "Sounds"), detail: L("Sons do Discord nos avisos", "Discord sounds in alerts") },
  ];
}
const healthFailing = () => healthChecks().filter((c) => !c.ok);
function healthWarn() {
  const failing = healthFailing();
  const sig = failing.length ? `${VERSION}:${failing.map((c) => c.id).join(",")}` : "";
  if (sig === (Data.load("healthWarned") || "")) return;
  Data.save("healthWarned", sig);
  if (!failing.length || discreetActive()) return;
  const n = failing.length;
  let close = null;
  close = safe(() => UI.showNotice(L(`O Lurk encontrou ${n} ${plural(n, "função que não está funcionando", "funções que não estão funcionando")} neste Discord.`, `Lurk found ${n} ${plural(n, "feature that isn't working", "features that aren't working")} on this Discord.`), { type: "warning", timeout: 0, buttons: [{ label: L("Ver detalhes", "See details"), onClick: () => { safe(() => close?.()); openApp([{ type: "home" }, { type: "settings" }, { type: "settingsPage", id: "health" }]); } }] }));
}
function HealthList() {
  useTicker(15000);
  const [, bump] = React.useState(0);
  const errs = (errLog.list || safe(() => Data.load(k("errorLog"))) || []).slice(0, 20);
  const clearErrs = () => { errLog.list = []; Data.save(k("errorLog"), []); bump((n) => n + 1); };
  const checks = healthChecks();
  const failing = checks.filter((c) => !c.ok);
  const signals = [["message", L("Mensagem", "Message")], ["typing", L("Digitação", "Typing")], ["presence", L("Mudança de status", "Status change")], ["voice", "Call"]];
  const row = (c) => h("div", { key: c.id, className: "dmtt-row" },
    h("span", { className: `dmtt-health-dot ${c.ok ? "is-ok" : c.bad ? "is-bad" : "is-warn"}`, "aria-hidden": "true" }),
    h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, c.label), h("span", { className: "dmtt-row-sub" }, c.detail)),
    h("span", { className: "dmtt-row-detail" }, c.ok ? L("Funcionando", "Working") : c.bad ? L("Parou", "Broken") : L("Indisponível", "Unavailable")));
  const report = () => {
    const text = [`Lurk ${VERSION}`, ...errs.map((x) => `ERR ${x.n}x ${x.where}: ${x.msg} @ ${x.frame}`), ...checks.map((c) => `${c.ok ? "OK " : c.bad ? "ERRO" : "FALTA"} ${c.id}`), ...signals.map(([key]) => `${key}: ${health.last[key] ? `${Math.round((Date.now() - health.last[key]) / 1000)}s` : "-"}`)].join("\n");
    const ok = safe(() => { window.DiscordNative.clipboard.copy(text); return true; }) || safe(() => { navigator.clipboard.writeText(text); return true; });
    toast(ok ? L("Diagnóstico copiado", "Diagnostics copied") : L("Não foi possível copiar", "Couldn't copy"), { type: ok ? "success" : "error" });
  };
  return h(React.Fragment, null,
    h(Group, { footer: failing.length ? L("O que aparece como parado costuma voltar numa atualização do Lurk depois que o Discord muda alguma coisa.", "Things marked as broken usually come back in a Lurk update after Discord changes something.") : L("Tudo que o Lurk usa do Discord foi encontrado.", "Everything Lurk needs from Discord was found.") },
      h("div", { className: "dmtt-row" },
        h(IconTile, { name: "shield", color: failing.length ? (failing.some((c) => c.bad) ? "#ff453a" : "#ff9f0a") : "#30d158", size: 30 }),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, failing.length ? L(`${failing.length} de ${checks.length} com problema`, `${failing.length} of ${checks.length} with a problem`) : L("Tudo funcionando", "Everything is working")), h("span", { className: "dmtt-row-sub" }, `Lurk ${VERSION}`)))),
    failing.length ? h(Group, { header: L("Com problema", "With a problem") }, failing.map(row)) : null,
    h(Group, { header: L("Funcionando", "Working") }, checks.filter((c) => c.ok).map(row)),
    errs.length ? h(Group, { header: L(`Erros recentes · ${errs.length}`, `Recent errors · ${errs.length}`), footer: L("Falhas internas que o Lurk contornou sozinho. Ficam só no seu computador.", "Internal failures Lurk worked around on its own. They stay on your computer.") },
      errs.map((x) => h("div", { key: x.key, className: "dmtt-row" },
        h("span", { className: "dmtt-health-dot is-warn", "aria-hidden": "true" }),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, x.msg), h("span", { className: "dmtt-row-sub" }, [x.where, x.frame].filter(Boolean).join(" · "))),
        h("span", { className: "dmtt-row-detail" }, `${x.n}x · ${relTime(x.last)}`))),
      h("button", { className: "dmtt-row dmtt-row-action", onClick: clearErrs }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Limpar erros", "Clear errors"))))) : null,
    h(Group, { header: L("Últimos sinais recebidos", "Last signals received"), footer: L("Desde que o Lurk abriu. Se o Discord está em uso e nada chega há muito tempo, algo pode ter parado.", "Since Lurk started. If you're using Discord and nothing has arrived for a long time, something may have stopped.") },
      signals.map(([key, label]) => h("div", { key, className: "dmtt-row" },
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, label)),
        h("span", { className: "dmtt-row-detail" }, health.last[key] ? L(`há ${fmtDur(Date.now() - health.last[key])}`, `${fmtDur(Date.now() - health.last[key])} ago`) : L("Nenhum ainda", "None yet"))))),
    h(Group, null, h("button", { className: "dmtt-row dmtt-row-action", onClick: report }, h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Copiar diagnóstico", "Copy diagnostics"))))));
}
function QuietHoursRow() {
  useBus(settingsBus);
  const s = getSettings();
  if (!s.quietEnabled) return null;
  const input = (key, label) => h("input", { className: "dmtt-text dmtt-time", type: "time", "aria-label": label, value: s[key] || "", onChange: (e) => setSetting(key, e.target.value || (key === "quietFrom" ? "23:00" : "08:00")) });
  return h("div", { className: "dmtt-row" },
    h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, L("Das", "From")), quietActive() ? h("span", { className: "dmtt-row-sub" }, L("Em silêncio agora", "Quiet right now")) : null),
    input("quietFrom", L("Início do silêncio", "Quiet start")),
    h("span", { className: "dmtt-row-detail" }, L("às", "to")),
    input("quietTo", L("Fim do silêncio", "Quiet end")));
}
function IgnoredList() {
  useBus(historyBus);
  const ig = getIgnored();
  const entries = [
    ...Object.entries(ig.users).map(([id, x]) => ({ type: "users", id, label: nameOf(id, { label: x.label }), sub: usernameOf(id) ? `@${usernameOf(id)}` : L("Pessoa", "Person") })),
    ...Object.entries(ig.guilds).map(([id, x]) => ({ type: "guilds", id, label: safe(() => GuildStore?.getGuild?.(id)?.name) || x.label, sub: L("Servidor inteiro", "Whole server"), icon: "globe" })),
    ...Object.entries(ig.channels).map(([id, x]) => ({ type: "channels", id, ...ignoredChannelInfo(id, x) })),
  ];
  return entries.length
    ? h(Group, { footer: L("O Lurk não registra nada que venha dessas pessoas, servidores, canais e grupos. O que já tinha sido salvo continua.", "Lurk doesn't log anything from these people, servers, channels and groups. What was already saved stays.") }, entries.map((e) => h("div", { key: e.type + e.id, className: "dmtt-row" },
        e.type === "users" ? h(Avatar, { userId: e.id, size: 30 }) : h(IconTile, { name: e.icon || "userPlus", color: "#8e8e93", size: 30 }),
        h("span", { className: "dmtt-row-main" }, h("span", { className: "dmtt-row-title" }, e.label), h("span", { className: "dmtt-row-sub" }, e.sub)),
        h("button", { className: "dmtt-link", onClick: () => toggleIgnore(e.type, e.id) }, L("Remover", "Remove")))))
    : h(Empty, { icon: "ban", title: L("Nada ignorado", "Nothing ignored") }, L("Clique com o botão direito em uma pessoa, grupo, canal ou servidor pra ignorar.", "Right-click a person, group, channel or server to ignore it."));
}

let appCloseBtn = null;
function closeApp() {
  if (appCloseBtn?.isConnected) { appCloseBtn.click(); return; }
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, which: 27, bubbles: true }));
}
function openApp(stack) {
  resetSeenSnap();
  UI.showConfirmationModal("", h(App, { initial: stack, onClose: closeApp }), { confirmText: L("Fechar", "Close"), cancelText: null });
}
const openHub = () => openApp([{ type: "home" }]);
function openHistory(filter = {}) {
  if (filter.userId) openApp([{ type: "home" }, { type: "typing" }, { type: "person", userId: filter.userId }]);
  else openApp([{ type: "home" }, { type: "typing", channelId: filter.channelId }]);
}
const openVip = (id) => openApp([{ type: "home" }, { type: "vip" }, { type: "vipPerson", userId: id }]);
const openSnipe = (channelId) => openApp([{ type: "home" }, { type: "snipe", channelId }]);

const placeLog = new Map();
function mayMove(key) {
  const now = Date.now();
  const e = placeLog.get(key) || { hits: [], until: 0 };
  placeLog.set(key, e);
  if (now < e.until) return false;
  e.hits = e.hits.filter((t) => now - t < 4000);
  if (e.hits.length >= 4) { e.until = now + 10 * 60000; e.hits = []; return false; }
  e.hits.push(now);
  return true;
}
function placeAfter(key, el, anchor) {
  if (!anchor?.parentElement || anchor.nextElementSibling === el) return;
  if (el.isConnected && el.parentElement === anchor.parentElement && !mayMove(key)) return;
  anchor.insertAdjacentElement("afterend", el);
}
let toolbarBtn = null;
let snipeBtn = null;
let friendsBtn = null;
let toolbarLang = null;
function makeTopButton(label, iconHTML, onClick) {
  const btn = document.createElement("div");
  btn.className = `dmtt-toolbar-btn ${upperContainerModule ? `${upperContainerModule.iconWrapper} ${upperContainerModule.clickable}` : ""}`;
  btn.setAttribute("role", "button");
  btn.setAttribute("tabindex", "0");
  btn.setAttribute("aria-label", label);
  btn.innerHTML = `${iconHTML}<span class="dmtt-toolbar-badge" hidden></span>`;
  btn.addEventListener("click", onClick);
  try { UI.createTooltip(btn, label, { side: "bottom" }); } catch {}
  return btn;
}
const svgStroke = (d) => `<svg class="dmtt-toolbar-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
function placeToolbarButton() {
  const s = getSettings();

  const key = `${lang()}|${s.lurkIcon}`;
  if (toolbarLang && toolbarLang !== key) { toolbarBtn?.remove(); snipeBtn?.remove(); friendsBtn?.remove(); toolbarBtn = null; snipeBtn = null; friendsBtn = null; }
  toolbarLang = key;
  if (!s.showToolbarButton) { toolbarBtn?.remove(); }
  else {
    if (!toolbarBtn) { toolbarBtn = makeTopButton("Lurk", svgStroke(LURK_ICON()), () => openHub()); updateBadge(); }
    const rca = document.querySelector('[aria-label="Removed Connection History"]');
    if (rca?.parentElement) {
      placeAfter("toolbar", toolbarBtn, rca);
      diag.toolbar = "next to RemovedConnectionAlerts";
    } else if (!toolbarBtn.isConnected) {
      const inbox = document.querySelector('[aria-label="Inbox"], [aria-label="Caixa de entrada"]');
      const upperCls = upperContainerModule?.upperContainer?.split(" ")[0];
      const upper = upperCls && document.querySelector(`.${upperCls}`);
      if (inbox?.parentElement) { inbox.parentElement.insertBefore(toolbarBtn, inbox); diag.toolbar = "before inbox"; }
      else if (upper?.lastElementChild) { upper.lastElementChild.insertAdjacentElement("afterbegin", toolbarBtn); diag.toolbar = "upperContainer"; }
    }
  }
  if (!s.showSnipeButton) { snipeBtn?.remove(); }
  else {
    if (!snipeBtn) { snipeBtn = makeTopButton(NAMES.snipe(), svgStroke(SI.clock), () => openSnipe(SelectedChannelStore?.getChannelId?.() || null)); updateSnipeBadge(); }
    const anchor = toolbarBtn?.isConnected ? toolbarBtn : document.querySelector('[aria-label="Removed Connection History"]');
    placeAfter("snipe", snipeBtn, anchor);
  }
  if (!s.friendsEnabled) { friendsBtn?.remove(); return; }
  if (!friendsBtn) { friendsBtn = makeTopButton(NAMES.friends(), svgStroke(SI.personBell), () => openApp([{ type: "home" }, { type: "friends" }])); updateFriendsBadge(); }
  const fAnchor = snipeBtn?.isConnected ? snipeBtn : toolbarBtn?.isConnected ? toolbarBtn : document.querySelector('[aria-label="Removed Connection History"]');
  placeAfter("friends", friendsBtn, fAnchor);
}
function latestFriendsTone() {
  if (!getSettings().friendsEnabled) return null;
  const rs = getReqSeen(), ms = getRemovedSeen();
  let best = 0, tone = null;
  const take = (at, t) => { if (at > best) { best = at; tone = t; } };
  for (const r of friendRequests()) if (!r.spam && r.sentAt > rs) take(r.sentAt, "green");
  for (const r of getRemovedFriends()) if (r.at > ms) take(r.at, "red");
  const sf = seenOf("contacts:first"), sr = seenOf("contacts:requests"), sd = seenOf("contacts:declined");
  for (const e of getFirstContacts()) if (e.at > sf) take(e.at, "green");
  for (const r of getCanceledReqs()) if ((r.canceledAt || 0) > sr) take(r.canceledAt, "red");
  for (const r of getDeclinedSent()) { const at = r.declinedAt || r.noticedAt || 0; if (at > sd) take(at, "red"); }
  return tone;
}
function updateFriendsBadge() {
  const badge = friendsBtn?.querySelector(".dmtt-toolbar-badge");
  if (!badge) return;
  const n = getSettings().showBadge ? safe(() => newFriendsCount()) || 0 : 0;
  badge.hidden = !n;
  badge.textContent = n > 99 ? "99+" : String(n);
  badge.classList.toggle("is-green", !!n && safe(() => latestFriendsTone()) === "green");
}
function updateBadge() {
  const badge = toolbarBtn?.querySelector(".dmtt-toolbar-badge");
  if (!badge) return;
  const n = getSettings().showBadge
    ? unseenTyping(seenOf("typing")) + unseenMentionsAll(seenOf) + unseenGaveUp(seenOf)
    : 0;
  badge.hidden = !n;
  badge.textContent = n > 99 ? "99+" : String(n);
}
function updateSnipeBadge() {
  const badge = snipeBtn?.querySelector(".dmtt-toolbar-badge");
  if (!badge) return;
  const n = getSettings().showBadge ? newChangesCount() + newProfileCount() + newVoiceCount() : 0;
  badge.hidden = !n;
  badge.textContent = n > 99 ? "99+" : String(n);
}

let domObserver = null;
let domRaf = 0;
const hasClass = (el, re) => [...(el?.classList || [])].some((c) => re.test(c));
function seenSpan(info, extra) {
  const span = document.createElement("span");
  span.className = `dmtt-ls ${extra || ""}`;
  span.textContent = fmtSeen(info);
  span.title = fmtSeenTitle(info);
  return span;
}
function updateSpan(span, info) {
  const t = fmtSeen(info), ti = fmtSeenTitle(info);
  if (span.textContent !== t) span.textContent = t;
  if (span.title !== ti) span.title = ti;
}
function injectRow(content, uid, keep) {
  if (!content) return;
  const info = isVip(uid) ? lastSeenInfo(uid) : null;
  let span = content.querySelector(".dmtt-ls");
  if (!info) return;
  const sub = [...content.children].find((c) => hasClass(c, /^subText_/));
  if (!span) span = seenSpan(info);
  else updateSpan(span, info);
  if (sub) {
    if (span.parentElement !== sub) sub.insertBefore(span, sub.firstChild);
    sub.classList.add("dmtt-ls-host");
    content.querySelector(":scope > .dmtt-ls-line")?.remove();
  } else {
    let line = content.querySelector(":scope > .dmtt-ls-line");
    if (!line) { line = document.createElement("div"); line.className = "dmtt-ls-line"; content.appendChild(line); }
    if (span.parentElement !== line) line.appendChild(span);
  }
  keep.add(span);
}
function userIdFromFiber(el) {
  let f = safe(() => BdApi.ReactUtils.getInternalInstance(el));
  for (let i = 0; f && i < 20; i++, f = f.return) {
    const id = f.memoizedProps?.user?.id || f.memoizedProps?.userId;
    if (typeof id === "string") return id;
  }
  return null;
}
const PLAT_ORDER = ["desktop", "mobile", "web", "embedded", "vr"];
function clientStatusOf(uid) {
  return safe(() => PresenceStore?.getState?.()?.clientStatuses?.[uid]) || safe(() => PresenceStore?.getClientStatus?.(uid)) || null;
}
const platList = (cs) => PLAT_ORDER.filter((p) => cs?.[p] && cs[p] !== "offline");
const platShort = (cs) => {
  const names = L({ desktop: "PC", mobile: "celular", web: "navegador", embedded: "console", vr: "VR" }, { desktop: "desktop", mobile: "mobile", web: "browser", embedded: "console", vr: "VR" });
  const n = platList(cs).map((p) => names[p] || p);
  const joined = n.length > 1 ? `${n.slice(0, -1).join(", ")} ${L("e", "and")} ${n[n.length - 1]}` : n[0];
  return L(`No ${joined}`, `On ${joined}`);
};
const platNames = (cs) => {
  const names = L({ desktop: "PC", mobile: "Celular", web: "Navegador", embedded: "Console", vr: "VR" }, { desktop: "Desktop", mobile: "Mobile", web: "Browser", embedded: "Console", vr: "VR" });
  return platList(cs).map((p) => names[p] || p).join(" + ");
};
function platNode(cs) {
  const span = document.createElement("span");
  span.className = "dmtt-plat";
  span.title = platNames(cs);
  for (const p of platList(cs)) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("width", "13"); svg.setAttribute("height", "13");
    svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2"); svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("stroke-linejoin", "round");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", DEVICE_ICON[p] || DEVICE_ICON.desktop);
    svg.appendChild(path);
    span.appendChild(svg);
  }
  return span;
}
function injectPlat(host, uid, keep) {
  if (!host || !uid) return;
  const cs = clientStatusOf(uid);
  const key = platList(cs).map((p) => `${p}:${cs[p]}`).join(",");
  let el = host.querySelector(":scope > .dmtt-plat");
  if (!key) { el?.remove(); return; }
  if (!el || el.dataset.k !== key) { el?.remove(); el = platNode(cs); el.dataset.k = key; host.appendChild(el); }
  keep.add(el);
}
const nameHostOf = (content) => content && ([...content.querySelectorAll("div,span")].find((d) => hasClass(d, /^nameAndDecorators_/)) || content.firstElementChild);
function migratePlatDefaults() {
  if (Data.load(k("platDefaults2"))) return;
  const st = getSettings();
  if (st.platDMs || st.platMembers) { setSetting("platDMs", false); setSetting("platMembers", false); }
  Data.save(k("platDefaults2"), Date.now());
}
function placePlatforms() {
  const s = getSettings();
  const keep = new Set();
  if (s.platShow) {
    if (s.platDMs) {
      for (const a of document.querySelectorAll('a[data-list-item-id^="private-channels-"][href^="/channels/@me/"]')) {
        const ch = ChannelStore?.getChannel?.(a.getAttribute("href").split("/").pop());
        if (ch?.type !== 1) continue;
        injectPlat(nameHostOf([...a.querySelectorAll("div")].find((d) => hasClass(d, /^content_/))), ch.getRecipientId?.() || ch.recipients?.[0], keep);
      }
    }
    if (s.platMembers) {
      for (const row of document.querySelectorAll('[class*="member_"]')) {
        if (!hasClass(row, /^member_{1,2}[0-9a-z]{5,6}$/)) continue;
        injectPlat(nameHostOf([...row.querySelectorAll("div")].find((d) => hasClass(d, /^content_/))), userIdFromFiber(row), keep);
      }
    }
    if (s.platHeader) {
      const ch = ChannelStore?.getChannel?.(SelectedChannelStore?.getChannelId?.());
      const uid = ch?.type === 1 ? (ch.getRecipientId?.() || ch.recipients?.[0]) : null;
      const upperCls = upperContainerModule?.upperContainer?.split(" ")[0];
      const upper = upperCls ? document.querySelector(`.${upperCls}`) : document.querySelector('section[class*="title_"]');
      const h1 = upper?.querySelector("h1");
      if (uid && h1 && platList(clientStatusOf(uid)).length) {
        let wrap = h1.querySelector(":scope > .dmtt-plat-h");
        if (!wrap) { wrap = document.createElement("span"); wrap.className = "dmtt-plat-h"; h1.appendChild(wrap); }
        injectPlat(wrap, uid, keep);
        if (wrap.firstChild) keep.add(wrap);
      }
    }
  }
  for (const el of document.querySelectorAll(".dmtt-plat, .dmtt-plat-h")) if (!keep.has(el)) el.remove();
}
function placeLastSeen() {
  if (discreetActive()) return;
  const s = getSettings();
  const keep = new Set();
  if (s.vipLastSeen && Object.keys(getVipList()).length) {
    if (s.vipLastSeenDMs) {
      for (const a of document.querySelectorAll('a[data-list-item-id^="private-channels-"][href^="/channels/@me/"]')) {
        const ch = ChannelStore?.getChannel?.(a.getAttribute("href").split("/").pop());
        if (ch?.type !== 1) continue;
        const uid = ch.getRecipientId?.() || ch.recipients?.[0];
        injectRow([...a.querySelectorAll("div")].find((d) => hasClass(d, /^content_/)), uid, keep);
      }
    }
    if (s.vipLastSeenMembers) {
      for (const row of document.querySelectorAll('[class*="member_"]')) {
        if (!hasClass(row, /^member_{1,2}[0-9a-z]{5,6}$/)) continue;
        const uid = userIdFromFiber(row);
        if (!uid) continue;
        injectRow([...row.querySelectorAll("div")].find((d) => hasClass(d, /^content_/)), uid, keep);
      }
    }
    if (s.vipLastSeenHeader) {
      const ch = ChannelStore?.getChannel?.(SelectedChannelStore?.getChannelId?.());
      const uid = ch?.type === 1 ? (ch.getRecipientId?.() || ch.recipients?.[0]) : null;
      const info = uid && isVip(uid) ? lastSeenInfo(uid) : null;
      const upperCls = upperContainerModule?.upperContainer?.split(" ")[0];
      const upper = upperCls ? document.querySelector(`.${upperCls}`) : document.querySelector('section[class*="title_"]');
      const h1 = upper?.querySelector("h1");
      if (info && h1) {
        let span = upper.querySelector(".dmtt-ls.is-header");
        if (!span) span = seenSpan(info, "is-header");
        else updateSpan(span, info);
        placeAfter("lastseen", span, h1);
        keep.add(span);
      }
    }
  }
  for (const span of document.querySelectorAll(".dmtt-ls")) if (!keep.has(span)) span.remove();
  for (const line of document.querySelectorAll(".dmtt-ls-line")) if (!line.querySelector(".dmtt-ls")) line.remove();
  for (const host of document.querySelectorAll(".dmtt-ls-host")) if (!host.querySelector(".dmtt-ls")) host.classList.remove("dmtt-ls-host");
}
function syncDOM() {
  if (discreetActive()) {
    toolbarBtn?.remove(); snipeBtn?.remove(); friendsBtn?.remove();
    safe(() => unmountGuildBar());
    document.querySelectorAll(".dmtt-ls, .dmtt-ls-line, .dmtt-plat, .dmtt-plat-h").forEach((n) => n.remove());
    document.querySelectorAll(".dmtt-ls-host").forEach((n) => n.classList.remove("dmtt-ls-host"));
    return;
  }
  try { placeToolbarButton(); } catch (e) { Logger.error("toolbar", e); }
  try { placeLastSeen(); } catch (e) { Logger.error("lastseen", e); }
  try { placePlatforms(); } catch (e) { Logger.error("platform", e); }
  try { placeGuildBar(); } catch (e) { Logger.error("guildbar", e); }
}
function startDOM() {
  stopDOM();
  syncDOM();
  domObserver = new MutationObserver(() => {
    if (domRaf) return;
    domRaf = requestAnimationFrame(() => { domRaf = 0; syncDOM(); });
  });
  domObserver.observe(document.body, { childList: true, subtree: true });
  safe(() => migratePlatDefaults());
  clearInterval(platTimer);
  platTimer = setInterval(() => { if (!discreetActive()) safe(() => placePlatforms()); }, 5000);
}
let platTimer = null;
function stopDOM() {
  domObserver?.disconnect();
  domObserver = null;
  if (domRaf) cancelAnimationFrame(domRaf);
  domRaf = 0;
  toolbarBtn?.remove(); toolbarBtn = null;
  snipeBtn?.remove(); snipeBtn = null;
  friendsBtn?.remove(); friendsBtn = null;
  unmountGuildBar();
  clearInterval(platTimer); platTimer = null;
  document.querySelectorAll(".dmtt-ls, .dmtt-ls-line, .dmtt-plat, .dmtt-plat-h").forEach((n) => n.remove());
  document.querySelectorAll(".dmtt-ls-host").forEach((n) => n.classList.remove("dmtt-ls-host"));
}

const CSS = `
.dmtt-plat { display: inline-flex; align-items: center; gap: 4px; margin-left: 6px; flex: none; vertical-align: middle; line-height: 0; color: var(--text-muted, #949ba4); opacity: .75; }
.dmtt-plat:hover { opacity: 1; }
.dmtt-plat svg { display: block; }
.dmtt-plat-h { display: inline; white-space: nowrap; }
.dmtt-plat-h .dmtt-plat { display: inline-flex; vertical-align: -1px; margin-left: 6px; }
.dmtt-ls { flex-shrink: 0; white-space: nowrap; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--channels-default, var(--text-muted)); }
.dmtt-ls-line { display: flex; min-width: 0; overflow: hidden; }
.dmtt-ls-host { display: flex !important; align-items: center; min-width: 0; }
.dmtt-ls-host > :not(.dmtt-ls) { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dmtt-ls-host > .dmtt-ls::after { content: "·"; margin: 0 4px; }
.dmtt-ls.is-header { align-self: center; margin-left: 8px; font-size: 13px; color: var(--text-muted); }
.dmtt-guildbar { display: flex; flex-direction: column; gap: var(--space-xs, 8px); width: 100%; }
.dmtt-guildbar.dmtt-empty-bar { display: none; }
.dmtt-li { position: relative; display: flex; justify-content: center; width: 100%; }
.dmtt-item { position: relative; left: var(--dmtt-dx, 0); flex: none; width: var(--dmtt-size, 40px); height: var(--dmtt-size, 40px); cursor: pointer; animation: dmtt-in .18s ease-out; }
.dmtt-avatar { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; transition: border-radius .15s ease; }
.dmtt-item:hover .dmtt-avatar, .dmtt-item:hover .dmtt-overlay { border-radius: 30%; }
.dmtt-overlay { position: absolute; inset: 0; border-radius: 50%; background: rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center; color: #fff; pointer-events: none; transition: border-radius .15s ease; overflow: hidden; }
.dmtt-overlay > * { color: #fff; transform: scale(.85); }
.dmtt-pill { position: absolute; left: 0; top: 50%; width: 4px; height: 8px; margin-top: -4px; border-radius: 0 4px 4px 0; background: #5865f2; transition: height .15s, margin-top .15s; }
.dmtt-li:hover .dmtt-pill { height: 20px; margin-top: -10px; }
.dmtt-ring { border-radius: 50%; animation: dmtt-in .18s ease-out, dmtt-ring 1.2s ease-out infinite; }
.dmtt-ring-overlay { background: rgba(35,165,90,.5); animation: dmtt-ring-flash 1.2s ease-in-out infinite; }
.dmtt-ring-overlay > svg { transform: none; animation: dmtt-ring-shake 1.2s ease-in-out infinite; }
.dmtt-ring-pill { background: #23a55a; height: 20px; margin-top: -10px; animation: dmtt-ring-pill 1.2s ease-in-out infinite; }
@keyframes dmtt-ring-flash { 0%, 100% { background: rgba(35,165,90,.25); } 50% { background: rgba(35,165,90,.75); } }
@keyframes dmtt-ring-pill { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }
.dmtt-item.dmtt-ring:hover { border-radius: 30%; }
@keyframes dmtt-ring { 0% { box-shadow: 0 0 0 0 rgba(35,165,90,.9); } 70% { box-shadow: 0 0 0 10px rgba(35,165,90,0); } 100% { box-shadow: 0 0 0 0 rgba(35,165,90,0); } }
@keyframes dmtt-ring-shake { 0%, 50%, 100% { transform: rotate(0); } 10%, 30% { transform: rotate(-14deg); } 20%, 40% { transform: rotate(14deg); } }
@keyframes dmtt-in { from { transform: scale(.6); opacity: 0; } to { transform: scale(1); opacity: 1; } }

.dmtt-toolbar-btn { position: relative; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--interactive-normal, var(--interactive-icon-default)); }
.dmtt-toolbar-btn:hover { color: var(--interactive-hover, var(--interactive-icon-hover)); }
.dmtt-toolbar-btn { width: 24px; height: 24px; margin: 0 6px; opacity: .85; transition: opacity .12s, color .12s; }
.dmtt-toolbar-btn:hover { opacity: 1; }
.dmtt-toolbar-icon { width: 20px; height: 20px; display: block; }
.dmtt-toolbar-badge { top: -5px !important; right: -7px !important; }
.dmtt-toolbar-badge.is-green { background: #23a55a !important; }
.dmtt-toolbar-badge { position: absolute; top: -4px; right: -6px; min-width: 16px; height: 16px; padding: 0 4px; box-sizing: border-box; border-radius: 8px; background: #ff3b30; color: #fff; font-size: 11px; font-weight: 700; line-height: 16px; text-align: center; pointer-events: none; }
.dmtt-toolbar-badge[hidden] { display: none; }

.dmtt-app {
  --c-text: var(--text-default, var(--text-normal, #dbdee1));
  --c-strong: var(--header-primary, var(--text-strong, #f2f3f5));
  --c-muted: var(--text-muted, #949ba4);
  --c-fill: var(--background-secondary, var(--background-base-lower, #2b2d31));
  --c-fill2: var(--background-tertiary, var(--background-base-lowest, #1e1f22));
  --c-hover: color-mix(in srgb, var(--c-text) 4%, transparent);
  --c-sep: var(--border-subtle, rgba(255,255,255,.07));
  --c-link: var(--text-link, #00a8fc);
  --c-red: #ff6961; --c-green: #30d158;
  display: flex; flex-direction: column; height: min(620px, 70vh); color: var(--c-text); font-size: 14px; line-height: 1.35; position: relative;
  -webkit-font-smoothing: antialiased;
}
.dmtt-app button { font-family: inherit; }
.dmtt-navbar { display: flex; align-items: center; gap: 8px; height: 36px; flex: none; border-bottom: 1px solid var(--c-sep); padding: 0 2px 6px; }
.dmtt-navbar-spacer { flex: 1; }
.dmtt-brand { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--c-muted); }
.dmtt-back { display: inline-flex; align-items: center; gap: 0; min-height: 32px; box-sizing: border-box; margin-left: -6px; padding: 4px 8px 4px 2px; border: none; border-radius: 8px; background: none; color: var(--c-link); font-size: 15px; cursor: pointer; max-width: 70%; }
.dmtt-back span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dmtt-back:hover, .dmtt-nav-icon:hover { background: var(--c-hover); }
.dmtt-nav-icon { display: inline-flex; align-items: center; justify-content: center; min-width: 32px; min-height: 32px; box-sizing: border-box; padding: 6px; border: none; border-radius: 8px; background: none; color: var(--c-link); cursor: pointer; }
.dmtt-body { flex: 1; overflow-y: auto; overflow-x: hidden; padding: 0 0 20px 0; margin-right: calc(-1 * var(--dmtt-sbw, 8px)); scrollbar-gutter: stable; display: flex; flex-direction: column; gap: 12px; animation: dmtt-push .22s cubic-bezier(.2,.8,.2,1); scrollbar-width: thin; scrollbar-color: var(--scrollbar-thin-thumb, rgba(0,0,0,.4)) var(--scrollbar-thin-track, transparent); }
@keyframes dmtt-push { from { opacity: 0; transform: translateX(14px); } to { opacity: 1; transform: none; } }
.dmtt-largetitle { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; padding: 14px 4px 0; }
.dmtt-largetitle h1 { margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -.01em; color: var(--c-strong); line-height: 1.15; }
.dmtt-largetitle-sub { margin-top: 3px; font-size: 13px; color: var(--c-muted); }
.dmtt-largetitle-sub::first-letter { text-transform: uppercase; }

.dmtt-search { display: flex; flex: none; align-items: center; gap: 6px; height: 34px; box-sizing: border-box; padding: 0 10px; border-radius: 10px; background: var(--c-fill2); color: var(--c-muted); }
.dmtt-search input { flex: 1; min-width: 0; border: none; outline: none; background: none; color: var(--c-text); font-size: 14px; }
.dmtt-search input::placeholder { color: var(--c-muted); }
.dmtt-search:focus-within { box-shadow: 0 0 0 2px rgba(10,132,255,.6); }
.dmtt-search-x { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; border: none; border-radius: 50%; background: var(--c-muted); color: var(--c-fill2); cursor: pointer; padding: 0; }

.dmtt-seg { display: flex; gap: 2px; padding: 2px; border-radius: 9px; background: var(--c-fill2); overflow-x: auto; scrollbar-width: none; flex: none; }
.dmtt-seg::-webkit-scrollbar { display: none; }
.dmtt-seg.is-fade-right { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(to right, #000 calc(100% - 36px), transparent); }
.dmtt-seg.is-fade-left { -webkit-mask-image: linear-gradient(to left, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(to left, #000 calc(100% - 36px), transparent); }
.dmtt-seg.is-fade-left.is-fade-right { -webkit-mask-image: linear-gradient(to right, transparent, #000 36px, #000 calc(100% - 36px), transparent); mask-image: linear-gradient(to right, transparent, #000 36px, #000 calc(100% - 36px), transparent); }
.dmtt-seg-btn { flex: 1 0 auto; display: inline-flex; align-items: center; justify-content: center; gap: 5px; height: 32px; padding: 0 10px; border: none; border-radius: 7px; background: transparent; color: var(--c-muted); font-size: 12.5px; font-weight: 500; cursor: pointer; transition: background .15s, color .15s; white-space: nowrap; }
.dmtt-seg-btn:hover { color: var(--c-text); }
.dmtt-seg-btn.is-live, .dmtt-seg-btn.is-live:hover, .dmtt-seg-btn.is-live.is-on { color: #23a55a; }
.dmtt-seg-btn.is-live.is-on { background: rgba(35,165,90,.16); }
.dmtt-seg-live { width: 7px; height: 7px; border-radius: 50%; background: #23a55a; flex: none; animation: dmtt-seg-pulse 1.6s ease-in-out infinite; }
@keyframes dmtt-seg-pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(35,165,90,.55); } 50% { box-shadow: 0 0 0 4px rgba(35,165,90,0); } }
.dmtt-seg-btn.is-on { background: var(--background-modifier-selected, rgba(255,255,255,.12)); color: var(--c-strong); box-shadow: 0 1px 3px rgba(0,0,0,.3); font-weight: 600; }
.dmtt-seg-n { font-size: 11px; opacity: .85; font-variant-numeric: tabular-nums; }
.dmtt-row2 { display: flex; flex-wrap: wrap; gap: 8px; }
.dmtt-row2 > .dmtt-seg { flex: 1 1 200px; }

.dmtt-sec { display: flex; flex-direction: column; }
.dmtt-sec-h { padding: 4px 14px 6px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: .03em; color: var(--c-muted); }
.dmtt-sec-f { padding: 6px 14px 0; font-size: 12px; color: var(--c-muted); line-height: 1.4; }
.dmtt-sec-f-top { padding-top: 0; }
.dmtt-group { border-radius: 12px; background: var(--c-fill); overflow: hidden; }
.dmtt-group > * { position: relative; }
.dmtt-group > * + *::before { content: ""; position: absolute; top: 0; left: 14px; right: 0; height: 1px; background: var(--c-sep); z-index: 1; }
.dmtt-group > * + *:has(.dmtt-tile, .dmtt-av, .dmtt-tl-dot, .dmtt-live-dot)::before { left: 54px; }
.dmtt-row { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 44px; padding: 8px 14px; box-sizing: border-box; border: none; background: transparent; color: inherit; text-align: left; font: inherit; }
button.dmtt-row { cursor: pointer; }
button.dmtt-row:hover, .dmtt-row[style*="pointer"]:hover { background: var(--c-hover); }
button.dmtt-row, .dmtt-back, .dmtt-nav-icon, .dmtt-link, .dmtt-more, .dmtt-action, .dmtt-tile-card, .dmtt-filter, .dmtt-close { transition: background-color .15s ease; }
button.dmtt-row:active { background: var(--background-modifier-active, rgba(255,255,255,.08)); }
.dmtt-row.is-danger .dmtt-row-title { color: var(--c-red); }
.dmtt-row-action .dmtt-row-title { color: var(--c-link); }
.dmtt-daynav { display: flex; align-items: center; gap: 8px; margin: 2px 0 10px; }
.dmtt-daynav-label { flex: 1; display: flex; flex-direction: column; align-items: center; font-size: 14px; font-weight: 600; color: var(--c-strong); }
.dmtt-daynav-sub { font-size: 11.5px; font-weight: 400; color: var(--c-muted); }
.dmtt-daybtn { width: 32px; height: 32px; border: none; border-radius: 50%; background: var(--c-fill); color: var(--c-link); font-size: 20px; line-height: 1; cursor: pointer; font-family: inherit; }
.dmtt-daybtn:disabled { opacity: .35; cursor: default; }
.dmtt-dayrow { align-items: flex-start; min-height: 36px; padding-top: 7px; padding-bottom: 7px; gap: 10px; }
.dmtt-dayrow-time { flex: none; width: 38px; font-size: 11.5px; line-height: 18px; color: var(--c-muted); font-variant-numeric: tabular-nums; }
.dmtt-dayrow-emoji { flex: none; width: 14px; display: inline-flex; justify-content: center; line-height: 18px; font-size: 13px; }
.dmtt-daydot { flex: none; width: 8px; height: 8px; margin: 5px 3px 0; border-radius: 50%; background: var(--c-muted); }
.dmtt-daydot.is-green { background: #30d158; } .dmtt-daydot.is-blue { background: #0a84ff; } .dmtt-daydot.is-red { background: #ff453a; } .dmtt-daydot.is-orange { background: #ff9f0a; } .dmtt-daydot.is-purple { background: #bf5af2; } .dmtt-daydot.is-yellow { background: #ffcc00; }
.dmtt-health-dot { flex: none; width: 10px; height: 10px; border-radius: 50%; background: var(--c-muted); }
.dmtt-health-dot.is-ok { background: #30d158; }
.dmtt-health-dot.is-warn { background: #ff9f0a; }
.dmtt-health-dot.is-bad { background: #ff453a; }
.dmtt-row-col { flex-direction: column; align-items: stretch; gap: 6px; }
.dmtt-row-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.dmtt-row-title { font-size: 14.5px; font-weight: 500; color: var(--c-strong); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dmtt-row-user { font-weight: 400; font-size: 12.5px; color: var(--c-muted); }
.dmtt-row-sub { font-size: 12.5px; color: var(--c-muted); overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.dmtt-aka { margin-top: 2px; font-size: 11.5px; opacity: .8; }
.dmtt-ctags { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
.dmtt-tag.is-ct-blue { background: rgba(10,132,255,.16); color: #409cff; }
.dmtt-tag.is-ct-indigo { background: rgba(94,92,230,.18); color: #7d7aff; }
.dmtt-tag.is-ct-brown { background: rgba(172,142,104,.18); color: #c4a77d; }
.dmtt-tag.is-ct-green { background: rgba(48,209,88,.16); color: #30d158; }
.dmtt-tag.is-ct-teal { background: rgba(100,210,255,.16); color: #64d2ff; }
.dmtt-tag.is-ct-gray { background: rgba(142,142,147,.2); color: #aeaeb2; }
.dmtt-alert-ico { width: 32px; height: 32px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: rgba(255,55,95,.16); color: #ff375f; flex: none; }
.dmtt-alert-text { white-space: normal; }
.dmtt-sthumb { position: relative; display: block; width: 82px; height: 46px; border-radius: 6px; overflow: hidden; background: #000; cursor: zoom-in; box-shadow: 0 0 0 1px rgba(255,255,255,.08); }
.dmtt-sthumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
.dmtt-sthumb-dot { position: absolute; left: 5px; top: 5px; width: 7px; height: 7px; border-radius: 50%; background: #f23f42; box-shadow: 0 0 0 2px rgba(0,0,0,.45); }
.dmtt-sthumb-pop { position: fixed; z-index: 10000; width: 336px; padding: 8px; border-radius: 10px; background: var(--background-floating, #111214); box-shadow: 0 8px 24px rgba(0,0,0,.45); pointer-events: none; }
.dmtt-sthumb-pop-img { position: relative; border-radius: 6px; overflow: hidden; background: #000; aspect-ratio: 16 / 9; }
.dmtt-sthumb-pop-img img { width: 100%; height: 100%; object-fit: contain; display: block; }
.dmtt-sthumb-pop-cap { display: flex; justify-content: space-between; gap: 8px; padding: 7px 2px 1px; font-size: 12.5px; color: var(--text-muted, #949ba4); }
.dmtt-sthumb-pop-cap b { color: var(--header-primary, #f2f3f5); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dmtt-sprev { display: flex; flex-direction: column; gap: 6px; margin-bottom: 10px; }
.dmtt-sprev-img { position: relative; display: block; width: 100%; padding: 0; border: 0; border-radius: 10px; overflow: hidden; background: #000; cursor: zoom-in; aspect-ratio: 16 / 9; }
.dmtt-sprev-img img { width: 100%; height: 100%; object-fit: contain; display: block; }
.dmtt-sprev-live { position: absolute; left: 8px; top: 8px; background: #f23f42; color: #fff; font-size: 10.5px; font-weight: 700; letter-spacing: .04em; padding: 1px 6px; border-radius: 4px; }
.dmtt-sprev-empty { display: flex; align-items: center; justify-content: center; gap: 8px; aspect-ratio: 16 / 9; border-radius: 10px; background: var(--c-fill); color: var(--c-muted); font-size: 12.5px; text-align: center; padding: 0 16px; }
.dmtt-sprev-meta { font-size: 11.5px; color: var(--c-muted); }
.dmtt-sprev-strip { margin-bottom: 10px; }
.dmtt-act-cover { border-radius: 8px; object-fit: cover; display: block; flex: none; }
.dmtt-act-cover.is-icon { display: flex; align-items: center; justify-content: center; color: #fff; }
.dmtt-act.dmtt-ss { grid-template-columns: 36px minmax(0,1fr) 64px; }
.dmtt-act .dmtt-ss-av { width: 36px; height: 36px; }
.dmtt-act .dmtt-ss-l1 > b { flex: none; max-width: 40%; }
.dmtt-act-name { color: var(--c-strong); font-weight: 500; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.dmtt-act-sub { font-size: 13px; color: var(--c-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
.dmtt-act-tag { display: inline-flex; align-items: center; padding: 0 8px; border-radius: 99px; font-size: 11.5px; line-height: 20px; white-space: nowrap; background: var(--background-modifier-accent, rgba(255,255,255,.06)); color: var(--c-muted); }
.dmtt-act-tag.is-green { background: rgba(35,165,90,.15); color: #5ccc7f; }
.dmtt-act-tag.is-blue { background: rgba(88,101,242,.18); color: #a5b0ff; }
.dmtt-act-tag.is-red { background: rgba(255,107,107,.15); color: #ff8a8a; }
.dmtt-act-track { display: grid; grid-template-columns: 32px minmax(0,1fr) auto; column-gap: 10px; align-items: center; padding: 3px 0; }
.dmtt-act-track img, .dmtt-act-track-ph { width: 32px; height: 32px; border-radius: 4px; object-fit: cover; background: var(--c-fill); }
.dmtt-act-track-tx { display: flex; flex-direction: column; min-width: 0; }
.dmtt-act-track-tx b { font-size: 12.5px; font-weight: 600; color: var(--c-strong); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dmtt-act-track-tx span { font-size: 11.5px; color: var(--c-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dmtt-cl { display: flex; flex-direction: column; padding: 0 4px; }
.dmtt-cl-hd { display: flex; align-items: center; gap: 12px; padding: 4px 4px 12px; }
.dmtt-cl-hd > span:last-child { display: flex; flex-direction: column; min-width: 0; }
.dmtt-cl-logo { width: 40px; height: 40px; border-radius: 12px; background: #5865f2; color: #fff; display: flex; align-items: center; justify-content: center; flex: none; }
.dmtt-cl-title { font-size: 18px; font-weight: 700; color: var(--c-strong); }
.dmtt-cl-ver { font-size: 12px; color: var(--c-muted); }
.dmtt-cl-sum { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 4px 8px; }
.dmtt-cl-pill { font-size: 11.5px; line-height: 20px; padding: 0 9px; border-radius: 99px; }
.dmtt-cl .is-new { --cl: #5ccc7f; --cl-bg: rgba(35,165,90,.15); }
.dmtt-cl .is-improved { --cl: #a5b0ff; --cl-bg: rgba(88,101,242,.18); }
.dmtt-cl .is-fixed { --cl: #ff8a8a; --cl-bg: rgba(255,107,107,.17); }
.dmtt-cl-pill { background: var(--cl-bg); color: var(--cl); }
.dmtt-cl-sec { display: flex; flex-direction: column; padding-bottom: 4px; }
.dmtt-cl-sh { display: flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--cl); padding: 10px 4px 6px; }
.dmtt-cl-sh::after { content: ""; flex: 1; height: 1px; background: var(--background-modifier-accent, rgba(255,255,255,.08)); }
.dmtt-cl-it { display: grid; grid-template-columns: 30px minmax(0,1fr) 14px; column-gap: 10px; align-items: start; width: 100%; padding: 7px 6px; border: 0; border-radius: 8px; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.dmtt-cl-it:hover { background: var(--c-hover, rgba(255,255,255,.04)); }
.dmtt-cl-ic { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: var(--cl-bg); color: var(--cl); }
.dmtt-cl-tx { display: flex; flex-direction: column; min-width: 0; }
.dmtt-cl-t1 { font-size: 13.5px; font-weight: 600; color: var(--c-strong); line-height: 1.3; }
.dmtt-cl-t2 { font-size: 12.5px; color: var(--c-muted); line-height: 1.4; margin-top: 1px; }
.dmtt-cl-x { font-size: 12.5px; color: var(--c-text); line-height: 1.45; margin-top: 7px; padding: 7px 10px; border-radius: 6px; background: var(--c-fill); border-left: 2px solid var(--cl); }
.dmtt-cl-chev { align-self: center; color: var(--c-muted); display: flex; transform: rotate(90deg); transition: transform .15s; }
.dmtt-cl-it.is-open .dmtt-cl-chev { transform: rotate(-90deg); }
.dmtt-cl-ft { display: flex; justify-content: flex-end; padding: 12px 4px 4px; }
.dmtt-cl-ok { background: #5865f2; color: #fff; border: 0; border-radius: 6px; padding: 7px 18px; font-size: 13px; font-weight: 500; cursor: pointer; }
.dmtt-cl-ok:hover { background: #4752c4; }
.dmtt-gap { display: grid !important; grid-template-columns: 32px auto minmax(0,1fr) auto; column-gap: 12px; align-items: center; color: var(--c-muted); min-height: 0 !important; padding-top: 7px !important; padding-bottom: 7px !important; }
.dmtt-gap-ic { width: 32px; display: flex; justify-content: center; opacity: .8; }
.dmtt-gap-t { font-size: 12.5px; font-weight: 500; }
.dmtt-gap-h { font-size: 12px; opacity: .85; }
.dmtt-gap-d { font-size: 12px; text-align: right; opacity: .85; }
.dmtt-ss { display: grid !important; grid-template-columns: 32px minmax(0,1fr) 74px; column-gap: 12px; align-items: center; text-align: left; width: 100%; }
.dmtt-ss-av { position: relative; width: 32px; height: 32px; }
.dmtt-tl-dot.dmtt-ss-st { margin: 0; }
.dmtt-tl-dot.dmtt-dot-phone { width: 10px; height: 15px; }
.dmtt-ss-main { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.dmtt-ss-l1 { display: flex; align-items: center; gap: 6px; font-size: 13.5px; white-space: nowrap; overflow: hidden; min-width: 0; color: var(--c-text); }
.dmtt-ss-l1 b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.dmtt-ss-k { display: inline-block; width: 8px; height: 8px; margin: 0 1px; border-radius: 50%; flex: none; }
.dmtt-ss-arrow { color: var(--c-muted); opacity: .7; }
.dmtt-ss-now { color: var(--c-green); font-weight: 600; }
.dmtt-ss-dim { color: var(--c-muted); }
.dmtt-ss-l2 { display: flex; align-items: center; gap: 4px; row-gap: 4px; flex-wrap: wrap; min-width: 0; }
.dmtt-ss-pc { display: inline-flex; align-items: center; gap: 4px; padding: 0 7px 0 5px; border-radius: 6px; background: var(--background-modifier-accent, rgba(255,255,255,.06)); font-size: 11.5px; line-height: 20px; color: var(--c-text); white-space: nowrap; }
.dmtt-ss-pc svg { color: var(--c-muted); }
.dmtt-ss-h { color: var(--c-muted); }
.dmtt-ss-pc.is-cur { background: rgba(35,165,90,.16); color: #5ccc7f; }
.dmtt-ss-pc.is-cur svg, .dmtt-ss-pc.is-cur .dmtt-ss-h { color: #5ccc7f; }
.dmtt-ss-sep { font-size: 11px; color: var(--c-muted); opacity: .7; }
.dmtt-ss-more { font-size: 11px; color: var(--c-muted); padding: 0 6px; border-radius: 6px; border: 1px dashed var(--background-modifier-accent, rgba(255,255,255,.15)); line-height: 18px; }
.dmtt-ss-tag { display: inline-flex; align-items: center; gap: 3px; padding: 0 6px; border-radius: 99px; background: var(--background-modifier-accent, rgba(255,255,255,.06)); color: var(--c-muted); font-size: 10.5px; line-height: 18px; white-space: nowrap; }
.dmtt-ss-dur { display: flex; flex-direction: column; align-items: flex-end; justify-content: center; padding-left: 10px; border-left: 1px solid var(--background-modifier-accent, rgba(255,255,255,.08)); align-self: stretch; }
.dmtt-ss-v { font-size: 13.5px; font-weight: 600; color: var(--c-text); white-space: nowrap; }
.dmtt-ss-c { font-size: 10.5px; color: var(--c-muted); }
.dmtt-ss-dur.is-live .dmtt-ss-v, .dmtt-ss-dur.is-live .dmtt-ss-c { color: var(--c-green); }
.dmtt-ss-detail { padding: 4px 12px 10px 56px; display: flex; flex-direction: column; gap: 4px; }
.dmtt-ss-ev { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--c-text); }
.dmtt-cc { align-items: center; gap: 10px; }
.dmtt-cc-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.dmtt-cc-top { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.dmtt-cc-title { flex: 1 1 auto; font-weight: 600; font-size: 14px; color: var(--c-text, var(--header-primary)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.dmtt-cc-time { margin-left: auto; font-size: 11.5px; color: var(--c-muted); white-space: nowrap; flex: none; }
.dmtt-cc-line { display: flex; align-items: center; gap: 6px; min-width: 0; min-height: 18px; }
.dmtt-cc-ico { width: 16px; height: 16px; flex: none; display: inline-flex; align-items: center; justify-content: center; color: var(--c-muted); }
.dmtt-cc-ico .dmtt-gf-ico { border-radius: 5px; font-size: 7px; background: #5865f2; color: #fff; display: inline-flex; align-items: center; justify-content: center; overflow: hidden; }
.dmtt-cc-ico.is-dm { color: #a5b0ff; }
.dmtt-cc-txt { font-size: 12.5px; color: var(--c-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.dmtt-cc-txt.is-strong { color: var(--c-text, var(--text-normal)); }
.dmtt-cc-txt.is-dm { color: #a5b0ff; }
.dmtt-cc-you { flex: none; display: inline-flex; align-items: center; padding: 0 6px; border-radius: 4px; background: rgba(88,101,242,.22); color: #a5b0ff; font-size: 10.5px; line-height: 16px; margin-left: 2px; white-space: nowrap; }
.dmtt-cc-acts { display: flex; gap: 6px; margin-top: 4px; flex-wrap: wrap; }
.dmtt-cc-chip { display: inline-flex; align-items: center; gap: 4px; padding: 1px 8px 1px 6px; border-radius: 99px; font-size: 11px; line-height: 18px; white-space: nowrap; }
.dmtt-cc-chip.is-muted, .dmtt-cc-chip.is-deafened { background: rgba(242,63,66,.16); color: #f57476; }
.dmtt-cc-chip.is-streamed { background: rgba(155,132,238,.18); color: #b3a2f5; }
.dmtt-cc-chip.is-video { background: rgba(59,165,92,.18); color: #5ccc7f; }
.dmtt-cc-chip.is-past { background: var(--background-modifier-accent, rgba(255,255,255,.06)); color: var(--c-muted); }
.dmtt-cc-check { display: inline-flex; margin-left: -3px; }
.dmtt-cc-note { font-size: 11px; color: var(--c-muted); }
.dmtt-cc-side { box-sizing: content-box; width: 82px; display: flex; flex-direction: column; align-items: flex-end; justify-content: center; gap: 6px; padding-left: 12px; border-left: 1px solid var(--background-modifier-accent, rgba(255,255,255,.08)); align-self: stretch; flex: none; }
.dmtt-cc-side.is-past .dmtt-peers { opacity: .75; }
.dmtt-cc-side .dmtt-peers-more { min-width: 0; margin-left: 4px; font-size: 11px; }
.dmtt-cc-side .dmtt-cc-count { max-width: 82px; overflow: hidden; text-overflow: ellipsis; }
.dmtt-cc-count { display: inline-flex; align-items: center; gap: 4px; font-size: 10.5px; color: var(--c-muted); white-space: nowrap; }
.dmtt-cc-count.is-live { color: var(--c-green); font-weight: 600; }
.dmtt-cc-ld { width: 6px; height: 6px; border-radius: 50%; background: var(--c-green); }
.dmtt-cc-ld.is-off { background: var(--c-muted); }
.dmtt-vpeer-sep { margin: 10px 0 4px; padding-top: 8px; border-top: 1px solid var(--background-modifier-accent, rgba(255,255,255,.08)); font-size: 12px; font-weight: 600; color: var(--c-muted); }
.dmtt-devchange { display: inline-flex; align-items: center; gap: 5px; }
.dmtt-devchange-arrow { color: var(--c-muted); }
.dmtt-devchange-at { color: var(--c-muted); }
.dmtt-gf-chev { transition: transform .15s ease; }
.dmtt-gf-chev.is-open { transform: rotate(90deg); }
.dmtt-gf-ico { flex: none; border-radius: 30%; object-fit: cover; display: inline-flex; align-items: center; justify-content: center; background: var(--c-fill, rgba(127,127,127,.2)); font-size: 11px; font-weight: 600; color: var(--c-muted); }
.dmtt-cs { display: inline-flex; align-items: center; gap: 4px; vertical-align: middle; }
.dmtt-cs-emoji { width: 16px; height: 16px; object-fit: contain; }
.dmtt-cs-uni { font-size: 14px; line-height: 1; }
.dmtt-hero-av { padding: 0; border: none; background: none; cursor: pointer; border-radius: 50%; line-height: 0; }
.dmtt-hero-av:hover { opacity: .85; }
.dmtt-row-sub:has(.dmtt-meta-line) { display: block; -webkit-line-clamp: unset; }
.dmtt-meta-line { display: block; }
.dmtt-nowrap { white-space: nowrap; }
.dmtt-row-detail { font-size: 14px; color: var(--c-muted); white-space: nowrap; flex: none; }
.dmtt-row-side { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex: none; }
.dmtt-row-time { font-size: 12px; color: var(--c-muted); font-variant-numeric: tabular-nums; white-space: nowrap; flex: none; }
.dmtt-row.dmtt-row-top { align-items: flex-start; }
.dmtt-row-top > .dmtt-row-time { line-height: 20px; }
.dmtt-chev { display: inline-flex; color: var(--c-muted); opacity: .55; flex: none; }
.dmtt-chev-rot { transition: transform .18s; }
.dmtt-cell.is-open > .dmtt-row .dmtt-chev-rot { transform: rotate(90deg); }
.dmtt-tile { display: inline-flex; align-items: center; justify-content: center; border-radius: 7px; color: #fff; flex: none; }
.dmtt-badge-red { min-width: 17px; height: 17px; padding: 0 5px; box-sizing: border-box; border-radius: 9px; background: #e0281f; color: #fff; font-family: "gg sans", "Noto Sans", -apple-system, "Segoe UI", sans-serif; font-size: 11px; font-weight: 800; line-height: 17px; letter-spacing: 0; font-variant-numeric: tabular-nums; text-align: center; flex: none; -webkit-font-smoothing: antialiased; }
.dmtt-countpill { font-size: 11px; font-weight: 600; padding: 0 6px; border-radius: 8px; line-height: 16px; background: var(--c-fill2); color: var(--c-text); }
.dmtt-strong { color: var(--c-strong); font-weight: 600; }
.dmtt-num { font-variant-numeric: tabular-nums; }
.dmtt-muted { color: var(--c-muted); }
.dmtt-small { font-size: 13px; }
.dmtt-time-lead { margin-right: 8px; }
.dmtt-sep { opacity: .7; }
.dmtt-inline { display: inline; }
.dmtt-devices { display: inline; margin-left: 5px; white-space: nowrap; }
.dmtt-sep + .dmtt-devices { margin-left: 0; }
.dmtt-device { display: inline; opacity: .9; }
.dmtt-device + .dmtt-device { margin-left: 3px; }
.dmtt-device svg { display: inline-block; vertical-align: -2px; }
.dmtt-flag-muted, .dmtt-flag-deafened { color: #ff6961; }
.dmtt-flag-streamed { color: #bf5af2; }
.dmtt-flag-video { color: var(--c-green); }

.dmtt-av { position: relative; flex: none; }
.dmtt-av img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; }
.dmtt-dot { position: absolute; }
.dmtt-dot::after, .dmtt-tl-dot::after { content: ""; position: absolute; inset: 0; background: var(--dot-c); -webkit-mask: var(--dot-m) center / 100% 100% no-repeat; mask: var(--dot-m) center / 100% 100% no-repeat; }
.dmtt-dot, .dmtt-tl-dot { --dot-c: var(--icon-status-offline, #84858d); --dot-m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Ccircle cx='.5' cy='.5' r='.5'/%3E%3C/svg%3E"); }
.dmtt-dot-online { --dot-c: var(--icon-status-online, #45a366); --dot-m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Ccircle cx='.5' cy='.5' r='.5'/%3E%3C/svg%3E"); }
.dmtt-dot-idle { --dot-c: var(--icon-status-idle, #ffc04e); --dot-m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Cmask id='m'%3E%3Crect width='1' height='1' fill='white'/%3E%3Ccircle cx='.25' cy='.25' r='.375' fill='black'/%3E%3C/mask%3E%3Ccircle cx='.5' cy='.5' r='.5' mask='url(%23m)'/%3E%3C/svg%3E"); }
.dmtt-dot-dnd { --dot-c: var(--icon-status-dnd, #da3e44); --dot-m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Cmask id='m'%3E%3Crect width='1' height='1' fill='white'/%3E%3Crect x='.125' y='.375' width='.75' height='.25' rx='.125' fill='black'/%3E%3C/mask%3E%3Ccircle cx='.5' cy='.5' r='.5' mask='url(%23m)'/%3E%3C/svg%3E"); }
.dmtt-dot-streaming { --dot-c: #593695; --dot-m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Cmask id='m'%3E%3Crect width='1' height='1' fill='white'/%3E%3Cpath d='M.35 .25L.783 .5L.35 .75z' fill='black'/%3E%3C/mask%3E%3Ccircle cx='.5' cy='.5' r='.5' mask='url(%23m)'/%3E%3C/svg%3E"); }
.dmtt-dot-offline, .dmtt-dot-invisible { --dot-c: var(--icon-status-offline, #84858d); --dot-m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3Cmask id='m'%3E%3Crect width='1' height='1' fill='white'/%3E%3Ccircle cx='.5' cy='.5' r='.25' fill='black'/%3E%3C/mask%3E%3Ccircle cx='.5' cy='.5' r='.5' mask='url(%23m)'/%3E%3C/svg%3E"); }
.dmtt-dot-phone { --dot-c: var(--icon-status-online, #45a366); --dot-m: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' preserveAspectRatio='none'%3E%3Cmask id='m'%3E%3Crect width='1' height='1' rx='.1875' ry='.125' fill='white'/%3E%3Crect x='.125' y='.16667' width='.75' height='.5' fill='black'/%3E%3Cellipse cx='.5' cy='.83333' rx='.125' ry='.08333' fill='black'/%3E%3C/mask%3E%3Crect width='1' height='1' mask='url(%23m)'/%3E%3C/svg%3E"); }
.dmtt-tl-dot { position: relative; width: 10px; height: 10px; flex: none; margin: 0 6px 0 2px; }
.dmtt-tl-dot:not([class*="dmtt-dot-"]) { --dot-c: var(--c-muted); }
.dmtt-live-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--c-green); flex: none; margin: 0 6px 0 2px; animation: dmtt-pulse 1.6s infinite; }
.dmtt-live-inline { color: var(--c-green); font-weight: 500; }
@keyframes dmtt-pulse { 0% { box-shadow: 0 0 0 0 rgba(48,209,88,.6); } 70% { box-shadow: 0 0 0 7px rgba(48,209,88,0); } 100% { box-shadow: 0 0 0 0 rgba(48,209,88,0); } }

.dmtt-switch { position: relative; width: 44px; height: 26px; flex: none; border: none; border-radius: 13px; background: rgba(120,120,128,.36); cursor: pointer; transition: background .2s; padding: 0; }
.dmtt-switch.is-on { background: var(--c-green); }
.dmtt-switch-knob { position: absolute; top: 2px; left: 2px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,.3); transition: transform .2s cubic-bezier(.3,.7,.4,1); }
.dmtt-switch.is-on .dmtt-switch-knob { transform: translateX(18px); }
.dmtt-stepper { display: inline-flex; align-items: center; gap: 4px; flex: none; }
.dmtt-step-btn { width: 28px; height: 28px; border: none; border-radius: 8px; background: var(--c-fill2); color: var(--c-strong); font-size: 17px; line-height: 1; cursor: pointer; }
.dmtt-step-btn:disabled { opacity: .35; cursor: default; }
.dmtt-stepper input { width: 52px; height: 28px; box-sizing: border-box; border: none; border-radius: 8px; background: var(--c-fill2); color: var(--c-strong); text-align: center; font-size: 14px; font-variant-numeric: tabular-nums; outline: none; }
.dmtt-step-unit { font-size: 12px; color: var(--c-muted); min-width: 20px; }
.dmtt-select { max-width: 55%; height: 30px; padding: 0 8px; border: none; border-radius: 8px; background: var(--c-fill2); color: var(--c-strong); font-size: 13.5px; cursor: pointer; outline: none; }
.dmtt-text { width: 100%; box-sizing: border-box; height: 34px; padding: 0 10px; border: none; border-radius: 8px; background: var(--c-fill2); color: var(--c-strong); font-size: 14px; outline: none; }
.dmtt-text:focus, .dmtt-stepper input:focus { box-shadow: 0 0 0 2px rgba(10,132,255,.6); }
.dmtt-search-hit .dmtt-crumb { padding: 8px 14px 0; font-size: 11px; color: var(--c-muted); }
.dmtt-btn-primary { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 16px; border: none; border-radius: 10px; background: #0071e3; color: #fff; font-size: 14px; font-weight: 600; cursor: pointer; }
.dmtt-btn-primary:hover { filter: brightness(1.05); }
.dmtt-center { display: flex; justify-content: center; }
.dmtt-link { align-self: flex-start; border: none; background: none; padding: 6px 4px; margin: -4px 0 -4px -4px; border-radius: 6px; color: var(--c-link); font-size: 13px; font-weight: 500; cursor: pointer; flex: none; }
.dmtt-link:hover { background: var(--c-hover); }
.dmtt-row > .dmtt-link { align-self: center; margin-left: 0; }
.dmtt-link.is-danger { color: var(--c-red); }
.dmtt-more { align-self: center; border: none; background: none; color: var(--c-link); font-size: 13px; font-weight: 500; cursor: pointer; padding: 6px 10px; border-radius: 8px; }
.dmtt-more:hover { background: var(--c-hover); }
.dmtt-del { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; flex: none; border: none; border-radius: 50%; background: var(--c-fill2); color: var(--c-muted); cursor: pointer; opacity: 0; transition: opacity .12s; padding: 0; }
.dmtt-row:hover .dmtt-del, .dmtt-card:hover .dmtt-del, .dmtt-cell:hover .dmtt-del, .dmtt-row:focus-within .dmtt-del, .dmtt-card:focus-within .dmtt-del, .dmtt-del:focus-visible { opacity: 1; }
.dmtt-del:hover { background: rgba(255,69,58,.1); color: var(--c-red); }
.dmtt-ok { display: inline-flex; align-items: center; flex: none; font-size: 12px; font-weight: 600; color: var(--c-green); }
.dmtt-tag { font-size: 11px; font-weight: 600; padding: 1px 7px; border-radius: 6px; background: var(--c-fill2); color: var(--c-text); border: none; white-space: nowrap; flex: none; font-family: inherit; }
.dmtt-tag.is-red { background: rgba(255,69,58,.16); color: #ff6961; }
.dmtt-tag.is-btn { cursor: pointer; }
.dmtt-row-tap { cursor: pointer; }
.dmtt-row-tap:hover { background: var(--c-hover); }
.dmtt-gu-line { display: flex; margin-top: 5px; }
.dmtt-gu-chev { display: inline-block; transition: transform .15s ease; }
.dmtt-gu-chev.is-open { transform: rotate(90deg); }
.dmtt-gu-list { display: flex; flex-direction: column; gap: 4px; margin-top: 6px; padding-left: 10px; border-left: 2px solid var(--c-sep); }
.dmtt-gu-item { display: flex; flex-direction: column; font-size: 12.5px; color: var(--c-text); }
.dmtt-gu-when { font-size: 11.5px; color: var(--c-muted); font-variant-numeric: tabular-nums; }

.dmtt-hero { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 16px 0 4px; text-align: center; }
.dmtt-hero-name { margin-top: 8px; font-size: 21px; font-weight: 700; color: var(--c-strong); }
.dmtt-hero-user { font-size: 13px; color: var(--c-muted); }
.dmtt-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-top: 8px; }
.dmtt-chip { font-size: 12px; font-weight: 500; padding: 3px 10px; border-radius: 12px; background: var(--c-fill); color: var(--c-text); }
.dmtt-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 14px; }
.dmtt-action { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 76px; padding: 9px 10px 7px; border: none; border-radius: 12px; background: var(--c-fill); color: var(--c-link); font-size: 11.5px; font-weight: 500; cursor: pointer; }
.dmtt-action:hover { background: var(--c-hover); }
.dmtt-action-ico { display: inline-flex; }
.dmtt-action.is-vip { color: #ffcc00; }
.dmtt-action.is-danger { color: var(--c-red); }
.dmtt-action.is-muted { color: var(--c-muted); }
.dmtt-stats { display: grid; border-radius: 12px; background: var(--c-fill); }
.dmtt-stat { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 10px 4px; min-width: 0; }
button.dmtt-stat { border: none; background: none; font: inherit; color: inherit; cursor: pointer; border-radius: 12px; }
button.dmtt-stat:hover { background: var(--c-hover); }
.dmtt-stat.is-link span { display: inline-flex; align-items: center; gap: 2px; }
.dmtt-stat + .dmtt-stat { border-left: 1px solid var(--c-sep); }
.dmtt-stat b { font-size: 18px; font-weight: 700; color: var(--c-strong); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dmtt-stat span { font-size: 11px; color: var(--c-muted); }
.dmtt-welcome-row .dmtt-row-sub { -webkit-line-clamp: 4; }
.dmtt-tiles { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.dmtt-tile-card { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; padding: 12px 14px; border: none; border-radius: 14px; background: var(--c-fill); color: inherit; text-align: left; cursor: pointer; transition: background .12s, transform .12s; min-width: 0; }
.dmtt-tile-card:hover { background: var(--c-hover); }
.dmtt-tile-card:active { transform: scale(.98); }
.dmtt-tile-dot { width: 8px; height: 8px; border-radius: 50%; margin-bottom: 6px; }
.dmtt-tile-card b { font-size: 26px; font-weight: 700; color: var(--c-strong); font-variant-numeric: tabular-nums; line-height: 1.05; }
.dmtt-tile-card span:last-child { font-size: 12px; color: var(--c-muted); }

.dmtt-card { display: flex; flex-direction: column; gap: 6px; padding: 10px 14px; }
.dmtt-card-head { display: flex; align-items: flex-start; gap: 10px; }
.dmtt-card-head > .dmtt-row-time { padding-top: 2px; }
.dmtt-card-action { font-weight: 400; color: var(--c-muted); font-size: 13px; }
.dmtt-bubble { padding: 8px 12px; border-radius: 14px; background: var(--c-fill2); white-space: pre-wrap; word-break: break-word; font-size: 14px; color: var(--c-text); align-self: flex-start; max-width: 100%; box-sizing: border-box; }
.dmtt-bubble.is-deleted { color: #ff6961; }
.dmtt-quote { padding: 4px 10px; border-left: 2px solid var(--c-sep); font-size: 12.5px; color: var(--c-muted); white-space: pre-wrap; word-break: break-word; display: flex; flex-direction: column; gap: 2px; }
.dmtt-quote b { color: var(--c-text); font-weight: 600; }
.dmtt-ver { display: grid; grid-template-columns: auto 14px 1fr; column-gap: 8px; font-size: 12.5px; padding: 2px 0 2px 2px; }
.dmtt-ver-row { display: contents; }
.dmtt-ver-time { padding-top: 1px; color: var(--c-muted); font-size: 11.5px; font-variant-numeric: tabular-nums; white-space: nowrap; line-height: 16px; text-align: right; }
.dmtt-ver-rail { position: relative; }
.dmtt-ver-rail::before, .dmtt-ver-rail::after { content: ""; position: absolute; left: 50%; width: 1.5px; margin-left: -.75px; background: var(--c-sep); }
.dmtt-ver-rail::before { top: 0; height: 5px; }
.dmtt-ver-rail::after { top: 15px; bottom: 0; }
.dmtt-ver-row.is-first .dmtt-ver-rail::before, .dmtt-ver-row.is-last .dmtt-ver-rail::after { display: none; }
.dmtt-ver-row.is-gap .dmtt-ver-rail::before { top: 0; bottom: 0; height: auto; }
.dmtt-ver-row.is-gap .dmtt-ver-rail::after { display: none; }
.dmtt-ver-dot { position: absolute; top: 5px; left: 50%; width: 8px; height: 8px; margin-left: -4px; box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--c-muted); }
.dmtt-ver-row.is-last .dmtt-ver-dot { background: var(--c-link); border-color: var(--c-link); }
.dmtt-ver-text { padding-top: 1px; line-height: 16px; color: var(--c-muted); white-space: pre-wrap; word-break: break-word; min-width: 0; }
.dmtt-ver-row.is-last .dmtt-ver-text { color: var(--c-text); }
.dmtt-ver-gap { padding: 6px 0; font-size: 10.5px; line-height: 13px; color: var(--c-muted); opacity: .75; }
.dmtt-files { display: flex; flex-wrap: wrap; gap: 8px; font-size: 12.5px; }
.dmtt-files a { color: var(--c-link); }
.dmtt-kw { color: var(--c-strong); background: rgba(255,159,10,.22); padding: 0 5px; border-radius: 5px; font-weight: 600; }
.dmtt-emoji { width: 16px; height: 16px; vertical-align: -3px; }
.dmtt-react-big { display: inline-flex; align-items: center; font-size: 26px; line-height: 1; }
.dmtt-react-big .dmtt-emoji { width: 30px; height: 30px; }
.dmtt-react-big.is-removed { opacity: .55; }

.dmtt-sub { display: flex; flex-direction: column; gap: 4px; padding: 0 14px 12px 40px; }
.dmtt-subrow { display: flex; gap: 10px; font-size: 12.5px; }
.dmtt-subrow-n { width: 22px; font-weight: 600; }
.dmtt-vdetail { gap: 6px; }
.dmtt-mini-h { margin-top: 6px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--c-muted); }
.dmtt-vpeer { display: flex; align-items: center; gap: 10px; }
.dmtt-vpeer.is-gone { opacity: .5; }
.dmtt-vpeer.is-self { margin: 0 -8px; padding: 6px 8px; border-radius: 10px; background: color-mix(in srgb, #ff9f0a 8%, transparent); }
.dmtt-vpeer-btn { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; border: none; border-radius: 50%; background: var(--c-fill2); color: var(--c-link); cursor: pointer; transition: background-color .15s ease; }
.dmtt-vpeer-btn:hover { background: var(--c-hover); }
.dmtt-vpeer-btn.is-on { background: rgba(255, 159, 10, .2); color: #ff9f0a; }
.dmtt-rank { flex: none; width: 14px; text-align: center; font-size: 12px; font-weight: 600; color: var(--c-muted); font-variant-numeric: tabular-nums; }
.dmtt-vlimit { margin: -4px 0 4px; }
.dmtt-vprev { color: #ff9f0a; }
.dmtt-vt { display: flex; align-items: center; gap: 8px; font-size: 12.5px; }
.dmtt-vt > .dmtt-num { width: 56px; flex: none; }
.dmtt-vt-dot { width: 13px; display: inline-flex; justify-content: center; flex: none; }
.dmtt-vt-dot::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--c-muted); }
.dmtt-vt-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 6px; font-size: 12.5px; }
.dmtt-cell.is-live { background: rgba(48,209,88,.07); }
.dmtt-peers { display: inline-flex; align-items: center; flex: none; }
.dmtt-peers img { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--c-fill); margin-left: -7px; object-fit: cover; }
.dmtt-peers img:first-child { margin-left: 0; }
.dmtt-peers-more { font-size: 11px; color: var(--c-muted); margin-left: 4px; }
.dmtt-rank { width: 18px; text-align: center; font-size: 13px; font-weight: 600; color: var(--c-muted); flex: none; font-variant-numeric: tabular-nums; }
.dmtt-bar { display: block; height: 4px; border-radius: 2px; background: var(--c-fill2); margin: 4px 0 2px; overflow: hidden; }
.dmtt-bar > span { display: block; height: 100%; border-radius: 2px; background: #bf5af2; }

.dmtt-empty { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 36px 20px; text-align: center; color: var(--c-muted); font-size: 13px; line-height: 1.45; }
.dmtt-empty-ico { display: flex; align-items: center; justify-content: center; width: 56px; height: 56px; border-radius: 50%; background: var(--c-fill); color: var(--c-muted); margin-bottom: 4px; }
.dmtt-empty-title { font-size: 16px; font-weight: 600; color: var(--c-strong); }
.dmtt-addid { gap: 8px; }
.dmtt-addid .dmtt-text { flex: 1; }
.dmtt-addid .dmtt-btn-primary { height: 34px; flex: none; }
.dmtt-btn-primary:disabled { opacity: .45; cursor: default; filter: none; }
.dmtt-app :focus { outline: none; }
.dmtt-app :focus-visible { outline: 2px solid #0a84ff; outline-offset: 2px; border-radius: 8px; }
.dmtt-app .dmtt-search input:focus-visible { outline: none; }
.dmtt-app .dmtt-row:focus-visible, .dmtt-app .dmtt-tile-card:focus-visible { outline-offset: -2px; }
.dmtt-app input::placeholder, .dmtt-app textarea::placeholder { color: var(--c-muted); opacity: 1; }
.dmtt-flashwrap.is-flash .dmtt-row-sub, .dmtt-flashwrap.is-flash .dmtt-card-action, .dmtt-flashwrap.is-flash .dmtt-meta-line, .dmtt-flashwrap.is-flash .dmtt-row-time, .dmtt-fr.is-flash .dmtt-row-sub, .dmtt-fr.is-flash .dmtt-fr-user, .dmtt-fr.is-flash .dmtt-fr-time { color: #a8aeb6; }
.dmtt-seg-wrap { position: relative; flex: none; }
button.dmtt-fr > .dmtt-chev { align-self: center; }
.dmtt-flashwrap.is-flash .dmtt-link, .dmtt-fr.is-flash .dmtt-link, .dmtt-fr.is-flash .dmtt-frbtn.is-plain { color: #4db3ff; }
.dmtt-seg-alert { position: absolute; top: 4px; width: 8px; height: 8px; border-radius: 50%; background: #e0281f; box-shadow: 0 0 0 2px var(--c-fill2); pointer-events: none; }
.dmtt-seg-alert.is-right { right: 3px; }
.dmtt-seg-alert.is-left { left: 3px; }
.dmtt-chipbar { display: flex; flex-wrap: wrap; gap: 6px; flex: none; }
.dmtt-filter { display: inline-flex; align-items: center; gap: 6px; min-height: 30px; padding: 0 12px; border: none; border-radius: 15px; background: var(--c-fill2); color: var(--c-text); font: inherit; font-size: 13px; font-weight: 500; cursor: pointer; }
.dmtt-filter:hover { background: var(--c-hover); }
.dmtt-filter.is-on { background: #0071e3; color: #fff; }
.dmtt-filter-n { font-size: 12px; color: var(--c-muted); font-variant-numeric: tabular-nums; }
.dmtt-filter.is-on .dmtt-filter-n { color: #fff; }
.dmtt-filter-n.is-alert { min-width: 16px; height: 16px; padding: 0 4px; box-sizing: border-box; border-radius: 8px; background: #e0281f; color: #fff; font-size: 11px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; }
.dmtt-agora { margin-top: 8px; font-size: 12.5px; color: var(--c-muted); text-align: center; }
.dmtt-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.dmtt-gallery .dmtt-media { width: 100%; height: auto; aspect-ratio: 1; }
.dmtt-gallery .dmtt-media.is-file { aspect-ratio: auto; height: 40px; min-width: 0; }
.dmtt-textarea { height: auto; min-height: 70px; padding: 8px 10px; resize: vertical; font-family: inherit; line-height: 1.4; }
.dmtt-row-actions { display: flex; justify-content: flex-end; gap: 8px; }
.dmtt-note { align-items: flex-start; }
.dmtt-note-text { display: block; white-space: pre-wrap; word-break: break-word; color: var(--c-strong); }
.dmtt-date-inputs { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dmtt-date-inputs .dmtt-select { max-width: none; height: 34px; }
.dmtt-year { width: 130px; }
.dmtt-date { width: auto; min-width: 150px; color-scheme: dark; }
.dmtt-time { width: 110px; margin-left: 8px; color-scheme: dark; }
.dmtt-check-label { display: inline-flex; align-items: center; gap: 8px; font-size: 13.5px; cursor: pointer; }
.dmtt-addid-msg { font-size: 13px; min-height: 0; padding-top: 0; }
.dmtt-addid-msg.is-ok { color: var(--c-green); }
.dmtt-addid-msg.is-err { color: #ff6961; }
.dmtt-select-wide { max-width: 100%; width: 100%; height: 34px; }
.dmtt-seg-n.is-alert { opacity: 1; min-width: 14px; height: 14px; padding: 0 4px; margin-left: 0; box-sizing: border-box; border-radius: 7px; background: #e0281f; color: #fff; font-family: "gg sans", "Noto Sans", -apple-system, "Segoe UI", sans-serif; font-size: 10px; font-weight: 800; line-height: 14px; letter-spacing: 0; text-align: center; display: inline-block; -webkit-font-smoothing: antialiased; }
.dmtt-fr { transition: background-color 1.2s ease; }
.dmtt-flashwrap { position: relative; transition: background-color 1.2s ease; }
.dmtt-flashwrap.is-flash, .dmtt-flashwrap.is-flash > .dmtt-card, .dmtt-flashwrap.is-flash > .dmtt-cell { background-color: rgba(10, 132, 255, .09); }
.dmtt-flashwrap > .dmtt-card, .dmtt-flashwrap > .dmtt-cell { transition: background-color 1.2s ease; }
.dmtt-flashdot { position: absolute; left: 4px; top: 50%; width: 7px; height: 7px; margin-top: -3.5px; border-radius: 50%; background: #0a84ff; z-index: 2; pointer-events: none; }
.dmtt-flashwrap > .dmtt-card ~ .dmtt-flashdot, .dmtt-flashwrap:has(> .dmtt-card) > .dmtt-flashdot { top: 22.5px; margin-top: 0; }
.dmtt-fr.is-flash { background-color: rgba(10, 132, 255, .09); }
.dmtt-fr-name { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dmtt-fr-name .dmtt-newdot { margin-right: 0; vertical-align: 0; }
.dmtt-fr-user { font-size: 12px; font-weight: 400; color: var(--text-muted); }
.dmtt-fr-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
.dmtt-bulk .dmtt-bar { margin-top: 6px; }
.dmtt-pc-what { font-weight: 400; color: var(--text-muted); }
.dmtt-srv-pill { display: inline-flex; align-items: center; gap: 7px; align-self: flex-start; max-width: 100%; margin-top: 5px; padding: 3px 10px 3px 3px; border-radius: 999px; background: var(--c-fill2); color: var(--c-strong); font-size: 13px; font-weight: 600; }
.dmtt-srv-ico { width: 20px; height: 20px; flex: none; border-radius: 50%; object-fit: cover; background: #5865f2; color: #fff; font-size: 9px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; }
.dmtt-srv-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dmtt-srv-facts { display: grid; gap: 1px; width: fit-content; max-width: 100%; margin-top: 8px; border-radius: 10px; overflow: hidden; background: var(--c-sep); }
.dmtt-srv-fact { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 6px 12px 7px; background: var(--c-fill2); }
.dmtt-srv-k { font-size: 10.5px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--c-muted); }
.dmtt-srv-v { font-size: 12.5px; color: var(--c-text); font-variant-numeric: tabular-nums; white-space: nowrap; }
.dmtt-srv-line { display: block; }
.dmtt-srv-v.is-strong { font-weight: 700; color: var(--c-strong); }
.dmtt-pc .dmtt-fr-name b { font-weight: 600; }
.dmtt-pc-imgs { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.dmtt-pc-av { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; }
.dmtt-pc-av.is-click, .dmtt-pc-banner.is-click { cursor: zoom-in; }
.dmtt-pc-lost { display: inline-flex; align-items: center; justify-content: center; background: var(--c-fill2); color: var(--c-muted); font-size: 12px; font-weight: 600; }
.dmtt-pc-banner.dmtt-pc-lost { border-radius: 8px; }
.dmtt-pc-av.dmtt-pc-lost { border-radius: 50%; }
.dmtt-media-strip { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.dmtt-media { position: relative; display: flex; align-items: center; justify-content: center; width: 132px; height: 96px; padding: 0; border: none; border-radius: 10px; overflow: hidden; background: var(--c-fill2); cursor: zoom-in; color: var(--c-text); }
.dmtt-media img, .dmtt-media video { width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }
.dmtt-media.is-deleted { box-shadow: inset 0 0 0 2px rgba(255,69,58,.55); }
.dmtt-media.is-deleted img, .dmtt-media.is-deleted video { opacity: .9; }
.dmtt-media.is-file { width: auto; min-width: 132px; max-width: 100%; height: 40px; padding: 0 12px; cursor: pointer; }
.dmtt-media.is-lost { cursor: default; color: var(--c-muted); }
.dmtt-media-file { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.dmtt-media.is-image .dmtt-media-file, .dmtt-media.is-video .dmtt-media-file { flex-direction: column; text-align: center; white-space: normal; padding: 0 8px; }
.dmtt-media-play { position: absolute; width: 34px; height: 34px; border-radius: 50%; background: rgba(0,0,0,.55); color: #fff; display: flex; align-items: center; justify-content: center; }
.dmtt-media-note { position: absolute; left: 0; right: 0; bottom: 0; font-size: 10px; background: rgba(0,0,0,.6); color: #fff; padding: 2px 4px; }
.dmtt-media.is-file .dmtt-media-note { position: static; background: none; color: var(--c-muted); padding: 0 0 0 8px; font-size: 11px; white-space: nowrap; }
.dmtt-viewer { position: absolute; inset: 0; z-index: 50; display: flex; flex-direction: column; background: rgba(10,10,12,.94); border-radius: inherit; }
.dmtt-viewer-bar { display: flex; align-items: center; gap: 6px; padding: 10px 12px; }
.dmtt-viewer-name { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 13px; color: #fff; }
.dmtt-viewer-btn { display: inline-flex; align-items: center; gap: 4px; padding: 6px 10px; border: none; border-radius: 8px; background: rgba(255,255,255,.1); color: #fff; font-size: 12.5px; cursor: pointer; }
.dmtt-viewer-btn:hover { background: rgba(255,255,255,.12); }
.dmtt-viewer-stage { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 0 12px 12px; }
.dmtt-viewer-stage img, .dmtt-viewer-stage video { max-width: 100%; max-height: 100%; border-radius: 8px; background: #000; }
.dmtt-viewer-fs { position: relative; display: flex; align-items: center; justify-content: center; max-width: 100%; max-height: 100%; min-height: 0; }
.dmtt-viewer-fs.is-fs { width: 100vw; height: 100vh; max-width: none; max-height: none; background: #000; }
.dmtt-viewer-fs.is-fs img, .dmtt-viewer-fs.is-fs video { width: 100vw; height: 100vh; max-width: none; max-height: none; object-fit: contain; border-radius: 0; background: #000; }
.dmtt-viewer-fsclose { position: absolute; top: 18px; right: 18px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border: 0; border-radius: 50%; background: rgba(0,0,0,.35); color: rgba(255,255,255,.85); cursor: pointer; backdrop-filter: blur(6px); transition: background .15s, color .15s; }
.dmtt-viewer-fsclose:hover { background: rgba(0,0,0,.6); color: #fff; }
.dmtt-fsmenu { position: fixed; z-index: 3; min-width: 168px; padding: 6px; border-radius: 8px; background: var(--background-floating, #111214); box-shadow: 0 8px 24px rgba(0,0,0,.5); }
.dmtt-fsmenu button { display: block; width: 100%; padding: 8px 10px; border: 0; border-radius: 4px; background: none; color: #dbdee1; font-size: 14px; text-align: left; cursor: pointer; }
.dmtt-fsmenu button:hover { background: #5865f2; color: #fff; }
.dmtt-viewer-wait { color: rgba(255,255,255,.7); font-size: 13px; }
.dmtt-pc-banner { width: 120px; height: 42px; border-radius: 8px; object-fit: cover; }
.dmtt-pc-none { font-size: 12px; color: var(--text-muted); }
.dmtt-pc-arrow { color: var(--text-muted); }
.dmtt-frbtn { height: 32px; padding: 0 14px; border-radius: 14px; border: none; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--c-fill2, rgba(120,120,128,.24)); color: var(--c-text, #fff); transition: opacity .15s, filter .15s; }
.dmtt-frbtn:hover:not(:disabled) { filter: brightness(1.06); }
.dmtt-frbtn:disabled { opacity: .5; cursor: default; }
.dmtt-frbtn.is-primary { background: #0071e3; color: #fff; }
.dmtt-frbtn.is-plain { background: transparent; color: var(--c-link); padding: 0 6px; }
.dmtt-fr { align-items: flex-start; }
.dmtt-fr .dmtt-av { margin-top: 2px; }
.dmtt-fr-head { display: flex; align-items: baseline; gap: 8px; }
.dmtt-fr-head .dmtt-fr-name { flex: 1; min-width: 0; }
.dmtt-fr-time { flex: none; font-size: 12px; color: var(--text-muted); cursor: default; }
.dmtt-frchips { display: flex; justify-content: flex-start; align-self: stretch; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
.dmtt-fr-tags, .dmtt-fr-actions { align-self: stretch; justify-content: flex-start; }
.dmtt-chip { display: inline-flex; align-items: center; gap: 5px; height: 22px; padding: 0 9px; border-radius: 11px; background: var(--c-fill2, rgba(120,120,128,.2)); color: var(--c-text, var(--text-default)); font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; cursor: default; }
.dmtt-chip svg { opacity: .7; }
.dmtt-chip.is-muted { color: var(--text-muted); }
.dmtt-hover { position: fixed; z-index: 10000; max-width: 260px; padding: 8px 10px; border-radius: 10px; background: rgba(28, 28, 30, .96); color: #f2f2f7; font-size: 12px; line-height: 1.45; box-shadow: 0 8px 24px rgba(0,0,0,.35); pointer-events: none; -webkit-backdrop-filter: blur(20px); backdrop-filter: blur(20px); font-family: var(--font-primary, inherit); }
.dmtt-hover-title { font-weight: 600; margin-bottom: 3px; }
.dmtt-hover-item { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dmtt-hover-item.is-muted { color: #98989f; }
.dmtt-fr-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 4px; }
.dmtt-nitro-img { width: 16px; height: 16px; }
.dmtt-kbd { min-width: 96px; height: 28px; padding: 0 10px; border-radius: 7px; border: 1px solid var(--c-sep, rgba(255,255,255,.12)); background: var(--c-fill2, rgba(120,120,128,.2)); color: var(--c-strong); font: inherit; font-size: 12.5px; font-weight: 600; font-family: ui-monospace, "SF Mono", Consolas, monospace; cursor: pointer; }
.dmtt-kbd.is-rec { border-color: #0a84ff; color: #0a84ff; }
.dmtt-freq { align-self: stretch; margin-top: 12px; padding: 10px 12px 8px; border-radius: 12px; background: var(--c-fill); text-align: left; }
.dmtt-freq-head { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 8px; }
.dmtt-freq-title { font-size: 13px; font-weight: 600; color: var(--c-strong); }
.dmtt-freq-sub { font-size: 11px; color: var(--c-muted); }
.dmtt-freq-grid { display: grid; grid-template-columns: 26px repeat(24, minmax(0, 1fr)); gap: 2px; align-items: center; }
.dmtt-freq-day { font-size: 11px; color: var(--c-muted); line-height: 1; }
.dmtt-freq-cell { aspect-ratio: 1; border-radius: 2px; background: var(--c-fill2, rgba(120,120,128,.18)); }
.dmtt-freq-hour { font-size: 11px; color: var(--c-muted); margin-top: 2px; white-space: nowrap; }
.dmtt-freq-hour:last-child, .dmtt-hbars-axis > span:last-child { justify-self: end; }
.dmtt-routine-map > .dmtt-freq { margin: 0; }
.dmtt-dy { display: flex; flex-direction: column; gap: 10px; }
.dmtt-dy .dmtt-group { margin: 0; }
.dmtt-dy-top { display: flex; flex-direction: column; gap: 1px; min-height: 64px; }
.dmtt-dy-top b { font-size: 26px; line-height: 1.15; font-weight: 700; color: var(--c-strong); font-variant-numeric: tabular-nums; }
.dmtt-dy-top span { font-size: 13px; color: var(--c-text); }
.dmtt-dy-top small { font-size: 12px; color: var(--c-muted); }
.dmtt-dy-nav { display: flex; align-items: center; justify-content: space-between; margin: 10px 0 8px; font-size: 12.5px; font-weight: 600; color: var(--c-strong); }
.dmtt-dy-nav button { display: grid; place-items: center; width: 28px; height: 28px; padding: 0; border: none; border-radius: 8px; background: var(--c-fill2); color: var(--c-text); cursor: pointer; }
.dmtt-dy-nav button:hover { background: var(--c-hover); }
.dmtt-dy-nav button:disabled { opacity: .3; cursor: default; }
.dmtt-dy-week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; }
.dmtt-dy-col { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 6px 0 5px; border: none; border-radius: 10px; background: none; color: var(--c-muted); font: inherit; cursor: pointer; }
.dmtt-dy-col:hover, .dmtt-dy-col.is-on { background: var(--c-fill2); }
.dmtt-dy-col:disabled { background: none; cursor: default; opacity: .4; }
.dmtt-dy-col > em { font-style: normal; font-size: 11.5px; font-weight: 600; color: var(--c-text); font-variant-numeric: tabular-nums; min-height: 15px; white-space: nowrap; }
.dmtt-dy-col > i { display: flex; align-items: flex-end; width: 60%; max-width: 30px; height: 84px; border-radius: 6px; background: var(--c-fill); overflow: hidden; }
.dmtt-dy-col > i > i { display: block; width: 100%; border-radius: 6px; background: rgba(35, 165, 90, .5); transition: height .25s; }
.dmtt-dy-col.is-on > i > i { background: #23a55a; }
.dmtt-dy-col > span { font-size: 11.5px; }
.dmtt-dy-col > small { font-size: 11px; line-height: 1; opacity: .8; }
.dmtt-dy-col.is-on > span, .dmtt-dy-col.is-on > em { color: var(--c-strong); }
.dmtt-dy-month { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
.dmtt-dy-wd { text-align: center; font-size: 11px; color: var(--c-muted); }
.dmtt-dy-cell { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; height: 42px; padding: 0; border: none; border-radius: 8px; background: var(--c-fill2); color: var(--c-text); font: inherit; cursor: pointer; }
.dmtt-dy-cell > small { font-size: 10.5px; line-height: 1; opacity: .75; }
.dmtt-dy-cell > em { font-style: normal; font-size: 12px; line-height: 1; font-weight: 600; font-variant-numeric: tabular-nums; min-height: 12px; }
.dmtt-dy-cell:disabled { opacity: .35; cursor: default; }
.dmtt-dy-cell.is-on { box-shadow: 0 0 0 2px var(--c-strong); }
.dmtt-dy-col.is-today > small, .dmtt-dy-cell.is-today > small { color: var(--c-link); opacity: 1; font-weight: 700; }
.dmtt-dy-quick { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
.dmtt-dy-quick button { height: 26px; padding: 0 11px; border: none; border-radius: 13px; background: var(--c-fill2); color: var(--c-text); font: inherit; font-size: 12px; font-weight: 500; cursor: pointer; }
.dmtt-dy-quick button:hover { background: var(--c-hover); }
.dmtt-dy-quick button.is-on { background: #23a55a; color: #fff; }
.dmtt-freq-block { margin: 0; padding: 12px 12px 10px; }
.dmtt-hbars { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 2px; height: 64px; align-items: end; }
.dmtt-hbar { display: flex; flex-direction: column-reverse; height: 100%; border-radius: 2px; background: var(--c-fill2, rgba(120,120,128,.18)); overflow: hidden; }
.dmtt-hbar > span { display: block; width: 100%; flex: none; }
.dmtt-hbars-axis { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); font-size: 11px; color: var(--c-muted); margin-top: 3px; white-space: nowrap; }
.dmtt-legend { display: flex; gap: 12px; margin-top: 8px; font-size: 11px; color: var(--c-muted); }
.dmtt-legend i { display: inline-block; width: 8px; height: 8px; border-radius: 2px; margin-right: 5px; vertical-align: 0; }
.dmtt-freq-empty { font-size: 12px; color: var(--c-muted); line-height: 1.4; }
.dmtt-tag.is-purple { background: rgba(191, 90, 242, .16); color: #bf5af2; }
.dmtt-tag.is-orange { background: rgba(255, 159, 10, .16); color: #ff9f0a; }
.dmtt-tag.is-vip { background: rgba(255, 204, 0, .16); color: #ffcc00; }
.dmtt-vipstar { display: inline-flex; align-items: center; justify-content: center; padding: 3px 7px; }
.dmtt-tag.is-nitro { background: rgba(255, 115, 250, .16); color: #ff73fa; }
.dmtt-guild-ic { width: 28px; height: 28px; border-radius: 8px; flex: none; object-fit: cover; }
.dmtt-guild-ic.is-text { display: flex; align-items: center; justify-content: center; background: var(--background-modifier-accent, #4e5058); color: var(--text-default); font-size: 10px; font-weight: 600; }
.dmtt-check { width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid var(--text-muted); display: flex; align-items: center; justify-content: center; font-size: 13px; color: #fff; flex: none; }
.dmtt-check.is-on { background: #0a84ff; border-color: #0a84ff; }
.dmtt-row-search { padding-top: 6px; padding-bottom: 6px; }
.dmtt-row-search .dmtt-search { margin: 0; flex: 1; }
.dmtt-newdot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #0a84ff; margin-right: 6px; vertical-align: 2px; }
.dmtt-avbtn { padding: 0; border: none; background: none; cursor: pointer; border-radius: 50%; flex: none; }
.dmtt-app { overscroll-behavior: contain; }
.dmtt-close { display: inline-flex; align-items: center; justify-content: center; min-width: 32px; min-height: 32px; box-sizing: border-box; padding: 6px; margin-left: 2px; border: none; border-radius: 8px; background: none; color: var(--c-link); cursor: pointer; flex: none; }
.dmtt-close:hover { background: var(--c-hover); }
.dmtt-body::-webkit-scrollbar { width: 8px; }
.dmtt-body::-webkit-scrollbar-thumb { background: var(--scrollbar-thin-thumb, rgba(255,255,255,.18)); border-radius: 4px; }
.dmtt-body::-webkit-scrollbar-track { background: transparent; }
.dmtt-version { text-align: center; font-size: 11px; color: var(--c-muted); padding: 8px 0 4px; }
`;

function flushAll() {
  safe(() => flushFreq());
  safe(() => flushReplies());
  safe(() => flushReactions());
  safe(() => flushAlerts());
  safe(() => flushErrors());
  flushVip();
  flushMentions();
  flushCalls();
  flushGroups();
}
function resetCaches() {
  settingsCache = historyCache = historyOwner = seenMapCache = seenSnapMap = null;
  alertCache = invisCache = reactCache = freqCache = freqXCache = replyCache = unusualCache = seenCache = profileCache = null;
  reqMemo = gapMemo = null;
  errLog.list = null;
  freqDirty = false;
  vipData.owner = mentionData.owner = callData.owner = null;
  vipData.dirty.clear();
  mentionData.dirty = callData.dirty = false;
  myCall.sess = null;
  discreet.streaming = false;
  for (const m of [typingSeen, invisibleThrottle, mentionCache, reactionCache, vipVoice, comboSeen, afterWatch, actProfileState, rawActivities, customStatusCache, csPending, presenceCache, presenceHeard, devLogged, devPending, declinedByMe, reqFirstSeen, profileFails, profileFetchedAt, knownContacts, firstThrottle, guildFriendCache, idStale, idVerifyQueue, idLastVerify, namePending, liveVoiceAt, streamState.last, streamState.lastUrl, foreignCache]) m.clear();
  streamState.blockedUntil = 0;
  streamState.status = null;
  profileQueue.length = vipProfileQueue.length = mediaQueue.length = 0;
  apiState.until = apiState.hits = 0;
}
let running = null;
function checkAccount() {
  const id = realId();
  if (!running || !id || !account || id === account) return false;
  const inst = running;
  inst.stop();
  inst.start();
  return true;
}
const onlyMine = (fn) => (a) => { if (sameAccount()) fn(a); };
const SUBS = Object.fromEntries(Object.entries({
  GUILD_MEMBERS_CHUNK_BATCH: onMembersChunk,
  GUILD_MEMBERS_CHUNK: onMembersChunk,
  TYPING_START: onTypingStart,
  MESSAGE_CREATE: onMessageCreate,
  MESSAGE_UPDATE: onceEarly(onMessageUpdate),
  MESSAGE_DELETE: onceEarly(onMessageDelete),
  MESSAGE_DELETE_BULK: onceEarly(onMessageDeleteBulk),
  RELATIONSHIP_ADD: (a) => { onRelationshipAdd(a); onFriendAdded(a); },
  RELATIONSHIP_REMOVE: (a) => { onFriendRemoved(a); onRelationshipRemove(a); },
  MESSAGE_REACTION_ADD: onReactionAdd,
  MESSAGE_REACTION_REMOVE: onReactionRemove,
  VOICE_STATE_UPDATES: (e) => { onVoiceStates(e); safe(() => onRingVoiceStates(e)); },
  CALL_CREATE: (e) => safe(() => onCallEvent(e)),
  CALL_UPDATE: (e) => safe(() => onCallEvent(e)),
  CALL_DELETE: (e) => safe(() => onCallEvent(e)),
  VOICE_CHANNEL_SELECT: (e) => { if (e?.channelId && ringing.has(e.channelId)) safe(() => setRinging(e.channelId, [])); },
  PRESENCE_UPDATES: onPresenceUpdates,
  PASSIVE_UPDATE_V1: onPassiveUpdate,
  PASSIVE_UPDATE_V2: onPassiveUpdate,
  PRESENCE_UPDATE: onPresenceUpdates,
  USER_PROFILE_FETCH_SUCCESS: onProfileFetched,
  CONNECTION_OPEN: () => { presenceHold = Date.now() + 8000; later(() => settlePresence(), 8500); later(() => checkAccount(), 1000); later(() => patchGatewayTyping(), 1500); later(subscribeVipGuilds, 3000); later(() => syncVipVoice(), 4000); later(() => initFriends(), 5000); },
}).map(([ev, fn]) => [ev, ev === "CONNECTION_OPEN" ? fn : onlyMine(fn)]));

module.exports = class Lurk {
  start() {
    sealed = false;
    running = this;
    DOM.addStyle(PLUGIN, CSS);
    if (!Dispatcher) {
      toast(L("Lurk: não encontrei o Dispatcher do Discord.", "Lurk: couldn't find Discord's Dispatcher."), { type: "error" });
      return;
    }
    if (realId()) { this.boot(); return; }
    clearInterval(this.waiting);
    this.waiting = setInterval(() => { if (realId()) { clearInterval(this.waiting); this.waiting = null; this.boot(); } }, 500);
  }

  boot() {
    account = realId();
    resetCaches();
    this.booted = true;
    lurkAlive = true;
    health.menus = 0;
    gb.logged = false;
    safe(() => migrateGroups());
    safe(() => absorbUnknown());
    this.onUnload = () => { try { flushAll(); } catch {} };
    window.addEventListener("beforeunload", this.onUnload);

    if (safe(() => migrateLegacy())) { settingsCache = null; toast(L("Lurk: seus dados do DMTypingTracker foram importados.", "Lurk: your DMTypingTracker data was imported."), { type: "success" }); }
    for (const [ev, fn] of Object.entries(SUBS)) Dispatcher.subscribe(ev, fn);
    presenceHold = 0;
    patchEarlyDispatch();
    safe(() => Data.delete("typingTrace"));
    later(() => patchGatewayTyping(), 2000);
    later(() => startActivityWatch(), 4000);
    safe(() => startUptime());
    safe(() => startDaily());

    window.__dmttSnipeHook = snipeInterceptor;
    snipeActive = true;
    if (!window.__dmttInterceptorAdded && typeof Dispatcher.addInterceptor === "function") {
      Dispatcher.addInterceptor((a) => { try { return window.__dmttSnipeHook?.(a) || false; } catch { return false; } });
      window.__dmttInterceptorAdded = true;
    }
    safe(() => applyStorageMigration());
    getHistory();
    loadVip();
    loadMentions();
    loadCalls();
    safe(() => enforceLimits());
    initPresenceCache();
    safe(() => initVoice());
    safe(() => initMyCall());
    safe(() => initKnownContacts());
    safe(() => scanRinging());
    PresenceStore?.addChangeListener?.(onPresenceChange);
    this.onChannelSelect = () => safe(() => placeLastSeen());
    SelectedChannelStore?.addChangeListener?.(this.onChannelSelect);
    this.onSettings = settingsBus.sub(() => { safe(() => syncDOM()); safe(() => updateFriendsBadge()); });
    this.onFriends = friendsBus.sub(() => safe(() => updateFriendsBadge()));
    Scheduler.start();
    Scheduler.once("friends", 8000, () => initFriends());
    UserStore?.addChangeListener?.(onUserStoreChange);
    diag.modules = { restAPI: RestAPI ? (RestAPI.getAPIBaseURL ? "baseurl" : "http") : null, profileActions: ProfileActions ? ProfileActions.via || "props" : null, profileModal: UserProfileModal ? UserProfileModal.via || "props" : null, relationshipActions: !!RelationshipActions, userProfileStore: !!UserProfileStore };
    saveDiag();
    Scheduler.once("identities", 10000, () => checkIdentities(true, true));
    Scheduler.every("watchProfile", 15 * 60000, () => checkWatchedProfile(), 20000);
    Scheduler.every("servers", SERVER_EVERY, () => checkServers(), 90000);
    Scheduler.once("vipOrphans", 20000, () => migrateOrphanVips());
    Scheduler.every("vipPurge", 3600000, () => purgeExpiredVips(), 60000);
    Scheduler.once("voiceMerge", 3000, () => { mergeSplitCalls(); mergeInvisibleCallEvents(); safe(() => foldDeviceEvents()); });
    Scheduler.every("voiceSync", 15000, () => syncVipVoice(), 8000);
    Scheduler.once("health", 20000, () => healthWarn());
    Scheduler.every("alive", 5 * 60000, () => safe(() => Data.save(k("aliveAt"), Date.now())), 5 * 60000);
    safe(() => { pruneFreq(); seedFreq(); });
    safe(() => cleanFalseInvisible());
    this.onKey = (e) => safe(() => onDiscreetKey(e));
    document.addEventListener("keydown", this.onKey, true);
    safe(() => checkMyStream());
    Scheduler.every("myStream", 3000, () => checkMyStream());
    Scheduler.every("freqSample", 60000, () => sampleFreq());
    Scheduler.every("freqFlush", 5 * 60000, () => { pruneFreq(); flushFreq(); });
    safe(() => migrateServerTyping());
    scheduleSubscribe();
    Scheduler.every("subscribe", 120000, () => subscribeVipGuilds());
    Scheduler.every("backup", 6 * 3600000, () => runBackup(false), 30000);
    Scheduler.once("mediaUpkeep", 60000, () => { safe(() => migrateAllProfileMedia()); safe(() => enforceMediaLimit()); safe(() => enforceProfileLimit()); });
    safe(() => initPendingReqs());
    safe(() => initOutgoingReqs());
    patchRelationshipActions();
    this.patchContextMenus();
    startDOM();
    safe(() => afterUpdateCheck());
    Scheduler.every("update", 6 * 3600000, () => checkForUpdate(false), 20000);
    Scheduler.every("lastSeen", 30000, () => placeLastSeen());
    Scheduler.every("dates", 30000, () => checkDates(), 15000);
    Scheduler.every("longOnline", 5 * 60000, () => checkLongOnline(), 3 * 60000);
  }

  patchContextMenus() {
    this.unpatchers = [];
    this.unpatchers.push(patchMenu("user-context", (ret, props) => {
      const id = props?.user?.id;
      if (!id || id === myId()) return;
      const attempts = getHistory().filter((r) => r.userId === id).reduce((n, r) => n + attemptsOf(r).length, 0);
      const vip = isVip(id);
      const label = props.user.globalName || props.user.username;
      const call = callTotals().find((t) => t.id === id);
      const cs = clientStatusOf(id);
      pushItems(ret, [
        ContextMenu.buildItem({ type: "separator" }),
        platList(cs).length ? ContextMenu.buildItem({ label: platShort(cs), disabled: true, action: () => {} }) : null,
        ContextMenu.buildItem({ label: `${NAMES.typing()}${attempts ? ` (${attempts})` : ""}`, action: () => openHistory({ userId: id }) }),
        vip ? ContextMenu.buildItem({ label: L("Ver na Lista VIP", "Open in VIP list"), action: () => openVip(id) }) : null,
        call ? ContextMenu.buildItem({ label: L(`Tempo em call juntos: ${fmtDur(call.ms)}`, `Call time together: ${fmtDur(call.ms)}`), action: () => openApp([{ type: "home" }, { type: "calls" }, { type: "callPerson", userId: id }]) }) : null,
        ContextMenu.buildItem({ type: "toggle", label: NAMES.vip(), checked: vip, action: () => toggleVip(id, label) }),
        ContextMenu.buildItem({ type: "toggle", label: L("Ignorar no Lurk", "Ignore in Lurk"), checked: isIgnoredUser(id), action: () => toggleIgnore("users", id, props.user.username) }),
      ].filter(Boolean));
    }));
    this.unpatchers.push(patchMenu("gdm-context", (ret, props) => {
      const ch = props?.channel;
      if (!ch?.id) return;
      const n = getHistory().filter((r) => r.channelId === ch.id).length;
      const sn = snipeCountFor(ch.id);
      pushItems(ret, [
        ContextMenu.buildItem({ type: "separator" }),
        ContextMenu.buildItem({ label: `${NAMES.typing()}${n ? ` (${n})` : ""}`, action: () => openHistory({ channelId: ch.id }) }),
        sn ? ContextMenu.buildItem({ label: `${NAMES.snipe()} (${sn})`, action: () => openSnipe(ch.id) }) : null,
        ContextMenu.buildItem({ type: "toggle", label: L("Ignorar grupo no Lurk", "Ignore group in Lurk"), checked: isIgnoredChannel(ch.id), action: () => toggleIgnore("channels", ch.id, channelLabel(ch)) }),
      ].filter(Boolean));
    }));
    this.unpatchers.push(patchMenu("channel-context", (ret, props) => {
      const ch = props?.channel;
      if (!ch?.id) return;
      const sn = snipeCountFor(ch.id);
      const label = ch.type === 4 ? L("Ignorar categoria no Lurk", "Ignore category in Lurk") : L("Ignorar canal no Lurk", "Ignore channel in Lurk");
      pushItems(ret, [
        ContextMenu.buildItem({ type: "separator" }),
        sn ? ContextMenu.buildItem({ label: `${NAMES.snipe()} (${sn})`, action: () => openSnipe(ch.id) }) : null,
        ContextMenu.buildItem({ type: "toggle", label, checked: isIgnoredChannel(ch.id), action: () => toggleIgnore("channels", ch.id, ch.name) }),
      ].filter(Boolean));
    }));
    this.unpatchers.push(patchMenu("guild-context", (ret, props) => {
      const g = props?.guild;
      if (!g?.id) return;
      pushItems(ret, [
        ContextMenu.buildItem({ type: "separator" }),
        ContextMenu.buildItem({ label: NAMES.guildFriends(), action: () => openApp([{ type: "home" }, { type: "guildFriends" }, { type: "guildFriends", guildId: g.id }]) }),
        ContextMenu.buildItem({ type: "toggle", label: L("Ignorar servidor no Lurk", "Ignore server in Lurk"), checked: isIgnoredGuild(g.id), action: () => toggleIgnore("guilds", g.id, g.name) }),
      ]);
    }));
  }

  stop() {
    clearInterval(this.waiting);
    this.waiting = null;
    running = null;
    if (!this.booted) { sealed = true; DOM.removeStyle(PLUGIN); return; }
    this.booted = false;
    try { if (myId() !== "unknown") Data.save(k("aliveAt"), Date.now()); } catch {}
    lurkAlive = false;
    clearLater();
    window.removeEventListener("beforeunload", this.onUnload);
    clearTimeout(diagTimer);
    diagTimer = null;
    try { for (const [ev, fn] of Object.entries(SUBS)) Dispatcher?.unsubscribe(ev, fn); } catch {}
    try { PresenceStore?.removeChangeListener?.(onPresenceChange); } catch {}
    for (const t of devPending.values()) clearTimeout(t.timer);
    safe(() => clearRinging());
    devPending.clear();
    devLogged.clear();
    try { SelectedChannelStore?.removeChangeListener?.(this.onChannelSelect); } catch {}
    try { this.onSettings?.(); } catch {}
    try { this.onFriends?.(); } catch {}
    try { UserStore?.removeChangeListener?.(onUserStoreChange); } catch {}
    Scheduler.stop();
    document.removeEventListener("keydown", this.onKey, true); recordingShortcut = null;
    clearTimeout(identityTimer); identityTimer = null;
    snipeActive = false;
    if (window.__dmttSnipeHook === snipeInterceptor) window.__dmttSnipeHook = null;
    sessions.forEach((s) => clearTimeout(s.timer));
    sessions.clear();
    pendingSent.forEach((p) => clearTimeout(p.timer));
    pendingSent.clear();
    flashWatch.forEach((w) => clearTimeout(w.timer));
    flashWatch.clear();
    safe(saveLiveVoice);
    clearInterval(liveVoiceBeat);
    clearInterval(streamBeat);
    safe(() => stopActivityWatch());
    safe(() => stopUptime());
    safe(() => stopDaily());
    clearTimeout(liveVoiceTimer);
    liveVoiceTimer = null;
    for (const id of [...vipVoice.keys()]) safe(() => closeVoice(id, true));
    safe(() => endMyCall(true));
    clearTimeout(mediaLimitTimer); mediaQueue.length = 0; closeViewer();
    safe(() => updater.notice?.()); updater.notice = null;
    afterWatch.clear();
    flushAll();
    sealed = true;
    account = null;
    mentionCache.clear();
    reactionCache.clear();
    Patcher.unpatchAll();
    (this.unpatchers || []).forEach((u) => { try { u(); } catch {} });
    this.unpatchers = [];
    stopDOM();
    DOM.removeStyle(PLUGIN);
  }

  getSettingsPanel() {
    resetSeenSnap();
    return h("div", { className: "dmtt-settings-host" }, h(App, { initial: [{ type: "home" }, { type: "settings" }] }));
  }
};

function pushItems(ret, items) {
  if (!ret?.props) return;
  const c = ret.props.children;
  if (Array.isArray(c)) c.push(...items);
  else ret.props.children = [c, ...items];
}
