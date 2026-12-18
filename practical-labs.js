(function (global) {
  "use strict";

  const LANGUAGES = ["es", "en", "ru", "de", "fr", "pt"];
  const localeIndex = language => Math.max(0, LANGUAGES.indexOf(language));
  const T = (es, en, ru, de, fr, pt) => [es, en, ru, de, fr, pt];
  const COPY = {
    sectionTitle: T("LABORATORIOS INTERACTIVOS", "INTERACTIVE PRACTICAL LABS", "ИНТЕРАКТИВНЫЕ ЛАБОРАТОРИИ", "INTERAKTIVE PRAXISLABORE", "LABORATOIRES INTERACTIFS", "LABORATÓRIOS INTERATIVOS"),
    sectionIntro: T("Cinco escenarios defensivos ficticios. Todas las decisiones se simulan localmente; no se contacta con sistemas externos.", "Five fictional defensive scenarios. Every decision is simulated locally; no external systems are contacted.", "Пять вымышленных защитных сценариев. Все решения моделируются локально; внешние системы не затрагиваются.", "Fünf fiktive Verteidigungsszenarien. Alle Entscheidungen werden lokal simuliert; externe Systeme werden nicht kontaktiert.", "Cinq scénarios défensifs fictifs. Chaque décision est simulée localement ; aucun système externe n’est contacté.", "Cinco cenários defensivos fictícios. Todas as decisões são simuladas localmente; nenhum sistema externo é contatado."),
    difficulty: T("Dificultad", "Difficulty", "Сложность", "Schwierigkeit", "Difficulté", "Dificuldade"),
    easy: T("Inicial", "Introductory", "Начальный", "Einfach", "Débutant", "Iniciante"),
    medium: T("Intermedia", "Intermediate", "Средний", "Mittel", "Intermédiaire", "Intermediário"),
    hard: T("Avanzada", "Advanced", "Продвинутый", "Fortgeschritten", "Avancé", "Avançado"),
    progress: T("Progreso", "Progress", "Прогресс", "Fortschritt", "Progression", "Progresso"),
    score: T("Puntuación", "Score", "Результат", "Punktzahl", "Score", "Pontuação"),
    retry: T("Volver a intentar", "Try again", "Пройти заново", "Erneut versuchen", "Réessayer", "Tentar novamente"),
    hint: T("Pista", "Hint", "Подсказка", "Hinweis", "Indice", "Dica"),
    check: T("Comprobar", "Check", "Проверить", "Prüfen", "Vérifier", "Verificar"),
    next: T("Continuar", "Continue", "Продолжить", "Weiter", "Continuer", "Continuar"),
    finish: T("Finalizar caso", "Finish case", "Завершить сценарий", "Fall abschließen", "Terminer le cas", "Concluir caso"),
    correct: T("Correcto", "Correct", "Верно", "Richtig", "Correct", "Correto"),
    incorrect: T("Aún no", "Not quite", "Не совсем", "Noch nicht", "Pas tout à fait", "Ainda não"),
    solution: T("Explicación", "Explanation", "Объяснение", "Erklärung", "Explication", "Explicação"),
    caseFile: T("Expediente del incidente", "Incident case file", "Досье инцидента", "Vorfallsakte", "Dossier d’incident", "Dossiê do incidente"),
    logs: T("Registros", "Logs", "Журналы", "Protokolle", "Journaux", "Registros"),
    alerts: T("Alertas", "Alerts", "Оповещения", "Warnmeldungen", "Alertes", "Alertas"),
    evidence: T("Evidencias", "Evidence", "Доказательства", "Belege", "Éléments", "Evidências"),
    hypothesis: T("Hipótesis", "Hypothesis", "Гипотеза", "Hypothese", "Hypothèse", "Hipótese"),
    response: T("Respuesta defensiva", "Defensive response", "Защитная мера", "Abwehrmaßnahme", "Réponse défensive", "Resposta defensiva"),
    chooseHypothesis: T("¿Qué explica mejor las señales?", "Which hypothesis best explains the signals?", "Какая гипотеза лучше всего объясняет сигналы?", "Welche Hypothese erklärt die Signale am besten?", "Quelle hypothèse explique le mieux les signaux ?", "Qual hipótese explica melhor os sinais?"),
    chooseResponse: T("¿Cuál es el siguiente paso más seguro?", "What is the safest next step?", "Какой следующий шаг безопаснее всего?", "Was ist der sicherste nächste Schritt?", "Quelle est la prochaine étape la plus sûre ?", "Qual é a próxima etapa mais segura?"),
    mailDetails: T("Correo ficticio · inspección sin enlaces activos", "Fictional email · inspect without active links", "Вымышленное письмо · ссылки неактивны", "Fiktive E-Mail · Links sind nicht aktiv", "Courriel fictif · liens inactifs", "E-mail fictício · links inativos"),
    sender: T("Remitente", "Sender", "Отправитель", "Absender", "Expéditeur", "Remetente"),
    subject: T("Asunto", "Subject", "Тема", "Betreff", "Objet", "Assunto"),
    message: T("Mensaje", "Message", "Сообщение", "Nachricht", "Message", "Mensagem"),
    displayedLink: T("Enlace mostrado como texto", "Link shown as plain text", "Ссылка показана обычным текстом", "Link als Klartext", "Lien affiché en texte brut", "Link exibido como texto"),
    inspectSignals: T("Marca las señales observadas", "Select the signals you observed", "Отметьте замеченные признаки", "Wähle die erkannten Hinweise", "Cochez les indices repérés", "Marque os sinais observados"),
    classification: T("Clasificación", "Classification", "Классификация", "Einstufung", "Classement", "Classificação"),
    suspicious: T("Sospechoso", "Suspicious", "Подозрительное", "Verdächtig", "Suspect", "Suspeito"),
    legitimate: T("Probablemente legítimo", "Likely legitimate", "Вероятно, легитимное", "Wahrscheinlich legitim", "Probablement légitime", "Provavelmente legítimo"),
    signalSender: T("Remitente o dominio inesperado", "Unexpected sender or domain", "Неожиданный отправитель или домен", "Unerwarteter Absender oder Domain", "Expéditeur ou domaine inattendu", "Remetente ou domínio inesperado"),
    signalUrgency: T("Urgencia o presión inusual", "Unusual urgency or pressure", "Необычная срочность или давление", "Ungewöhnliche Dringlichkeit oder Druck", "Urgence ou pression inhabituelle", "Urgência ou pressão incomum"),
    signalLink: T("Enlace no relacionado con el servicio", "Link unrelated to the service", "Ссылка не связана с сервисом", "Link passt nicht zum Dienst", "Lien sans rapport avec le service", "Link sem relação com o serviço"),
    signalAttachment: T("Adjunto o solicitud de datos inesperada", "Unexpected attachment or data request", "Неожиданное вложение или запрос данных", "Unerwarteter Anhang oder Datenanfrage", "Pièce jointe ou demande de données inattendue", "Anexo ou pedido de dados inesperado"),
    controls: T("Controles recomendados", "Recommended controls", "Рекомендуемые меры", "Empfohlene Maßnahmen", "Mesures recommandées", "Controles recomendados"),
    currentState: T("Estado actual", "Current state", "Текущее состояние", "Aktueller Status", "État actuel", "Estado atual"),
    firstPriority: T("Primera prioridad", "First priority", "Первоочередная задача", "Erste Priorität", "Première priorité", "Primeira prioridade"),
    choosePriority: T("Elige la prioridad inicial", "Choose the first priority", "Выберите первоочередную задачу", "Wähle die erste Priorität", "Choisissez la première priorité", "Escolha a prioridade inicial"),
    hardeningScore: T("Fortificación", "Hardening", "Укрепление", "Härtung", "Renforcement", "Fortalecimento"),
    filters: T("Filtros", "Filters", "Фильтры", "Filter", "Filtres", "Filtros"),
    severity: T("Severidad", "Severity", "Важность", "Schweregrad", "Gravité", "Severidade"),
    timeRange: T("Franja horaria", "Time range", "Время", "Zeitbereich", "Plage horaire", "Faixa de horário"),
    eventType: T("Tipo de evento", "Event type", "Тип события", "Ereignistyp", "Type d’événement", "Tipo de evento"),
    all: T("Todos", "All", "Все", "Alle", "Tous", "Todos"),
    high: T("Alta", "High", "Высокая", "Hoch", "Élevée", "Alta"),
    warning: T("Advertencia", "Warning", "Предупреждение", "Warnung", "Avertissement", "Aviso"),
    info: T("Informativa", "Informational", "Информация", "Information", "Information", "Informativa"),
    before: T("Antes de las 08:10", "Before 08:10", "До 08:10", "Vor 08:10", "Avant 08:10", "Antes das 08:10"),
    after: T("Desde las 08:10", "From 08:10", "С 08:10", "Ab 08:10", "À partir de 08:10", "A partir das 08:10"),
    auth: T("Autenticación", "Authentication", "Аутентификация", "Authentifizierung", "Authentification", "Autenticação"),
    access: T("Acceso", "Access", "Доступ", "Zugriff", "Accès", "Acesso"),
    backup: T("Copias de seguridad", "Backups", "Резервные копии", "Backups", "Sauvegardes", "Backups"),
    configuration: T("Configuración", "Configuration", "Конфигурация", "Konfiguration", "Configuration", "Configuração"),
    selectRelevant: T("Selecciona los eventos relevantes y ordénalos como cronología", "Select relevant events to build a timeline", "Выберите важные события для хронологии", "Wähle wichtige Ereignisse für eine Zeitleiste", "Sélectionnez les événements utiles pour la chronologie", "Selecione eventos relevantes para montar a linha do tempo"),
    selectedEvents: T("Cronología seleccionada", "Selected timeline", "Выбранная хронология", "Ausgewählte Zeitleiste", "Chronologie sélectionnée", "Cronologia selecionada"),
    noEvents: T("No hay eventos con estos filtros.", "No events match these filters.", "Нет событий по этим фильтрам.", "Keine Ereignisse für diese Filter.", "Aucun événement ne correspond à ces filtres.", "Nenhum evento corresponde a estes filtros."),
    selectOne: T("Selecciona una opción antes de continuar.", "Select an option before continuing.", "Выберите вариант, чтобы продолжить.", "Wähle eine Option, um fortzufahren.", "Choisissez une option pour continuer.", "Selecione uma opção para continuar."),
    noFilterChange: T("Cambiar filtros no borra tus selecciones.", "Changing filters keeps your selections.", "Изменение фильтров сохраняет выбор.", "Filteränderungen behalten deine Auswahl bei.", "Changer les filtres conserve votre sélection.", "Alterar filtros mantém suas seleções."),
    hintPenalty: T("Las pistas reducen ligeramente la puntuación máxima.", "Hints slightly reduce the maximum score.", "Подсказки немного снижают максимальный результат.", "Hinweise senken die mögliche Punktzahl leicht.", "Les indices réduisent légèrement le score maximal.", "As dicas reduzem um pouco a pontuação máxima."),
    fictional: T("Entorno ficticio · Sin red · Sin almacenamiento", "Fictional environment · Offline · No storage", "Вымышленная среда · Без сети · Без сохранения", "Fiktive Umgebung · Offline · Kein Speicher", "Environnement fictif · Hors ligne · Sans stockage", "Ambiente fictício · Offline · Sem armazenamento"),
    scoreLabel: T("Resultado final", "Final result", "Итоговый результат", "Endergebnis", "Résultat final", "Resultado final"),
    scenario: T("Escenario", "Scenario", "Сценарий", "Szenario", "Scénario", "Cenário"),
    signalReview: T("Revisa las señales y vuelve a intentarlo.", "Review the signals and try again.", "Изучите сигналы и попробуйте снова.", "Prüfe die Hinweise und versuche es erneut.", "Examinez les indices et réessayez.", "Revise os sinais e tente novamente."),
    stage: T("Etapa", "Stage", "Этап", "Stufe", "Étape", "Etapa"),
    unlock: T("Pista progresiva", "Progressive clue", "Постепенная подсказка", "Schrittweiser Hinweis", "Indice progressif", "Pista progressiva"),
    caseOutcome: T("Consecuencia simulada", "Simulated consequence", "Смоделированное последствие", "Simulierte Folge", "Conséquence simulée", "Consequência simulada"),
    startOver: T("Reiniciar este laboratorio", "Restart this lab", "Перезапустить лабораторию", "Dieses Labor neu starten", "Recommencer ce laboratoire", "Reiniciar este laboratório"),
    choose: T("Seleccionar", "Select", "Выбрать", "Auswählen", "Sélectionner", "Selecionar"),
    noExternal: T("No abras enlaces ni adjuntos: todo el material es texto simulado.", "Do not open links or attachments; all material is simulated text.", "Не открывайте ссылки и вложения: всё содержимое смоделировано текстом.", "Öffne keine Links oder Anhänge; alle Inhalte sind simuliert.", "N’ouvrez aucun lien ni pièce jointe : tout est simulé en texte.", "Não abra links nem anexos: todo o conteúdo é texto simulado.")
  };

  const SOC = {
    title: T("SOC · Centro de operaciones de seguridad", "SOC · Security operations center", "SOC · Центр мониторинга безопасности", "SOC · Sicherheitsleitstelle", "SOC · Centre des opérations de sécurité", "SOC · Centro de operações de segurança"),
    description: T("Investiga un inicio de sesión inusual con registros, alertas y evidencias de un entorno de capacitación.", "Investigate an unusual sign-in using logs, alerts, and evidence from a training environment.", "Изучите необычный вход по журналам, оповещениям и уликам учебной среды.", "Untersuche eine ungewöhnliche Anmeldung anhand von Protokollen, Warnungen und Belegen aus einer Trainingsumgebung.", "Enquêtez sur une connexion inhabituelle à l’aide de journaux, d’alertes et d’éléments d’un environnement d’entraînement.", "Investigue um login incomum usando registros, alertas e evidências de um ambiente de treinamento."),
    caseTitle: T("Cuenta ficticia «analyst-demo» · 18 de marzo", "Fictional account “analyst-demo” · March 18", "Вымышленная учётная запись «analyst-demo» · 18 марта", "Fiktives Konto „analyst-demo“ · 18. März", "Compte fictif « analyst-demo » · 18 mars", "Conta fictícia “analyst-demo” · 18 de março"),
    summary: T("El usuario no reconoce el acceso desde un dispositivo nuevo. Los eventos pertenecen únicamente al simulador.", "The user does not recognize a sign-in from a new device. Events exist only in this simulator.", "Пользователь не узнаёт вход с нового устройства. События существуют только в симуляторе.", "Der Nutzer erkennt die Anmeldung von einem neuen Gerät nicht. Die Ereignisse existieren nur in dieser Simulation.", "L’utilisateur ne reconnaît pas la connexion depuis un nouvel appareil. Les événements n’existent que dans cette simulation.", "A pessoa não reconhece o login em um novo dispositivo. Os eventos existem apenas nesta simulação."),
    logLines: [
      T("08:14:02 · WARN · 6 tentativas falhas para analyst-demo", "08:14:02 · WARN · 6 failed attempts for analyst-demo", "08:14:02 · ПРЕДУПРЕЖДЕНИЕ · 6 неудачных попыток analyst-demo", "08:14:02 · WARNUNG · 6 Fehlversuche für analyst-demo", "08:14:02 · AVERTISSEMENT · 6 échecs pour analyst-demo", "08:14:02 · AVISO · 6 tentativas falhas para analyst-demo"),
      T("08:15:19 · ALERT · inicio correcto desde dispositivo no visto", "08:15:19 · ALERT · successful sign-in from an unseen device", "08:15:19 · ТРЕВОГА · успешный вход с неизвестного устройства", "08:15:19 · ALARM · erfolgreiche Anmeldung von unbekanntem Gerät", "08:15:19 · ALERTE · connexion réussie depuis un appareil inconnu", "08:15:19 · ALERTA · login bem-sucedido de dispositivo desconhecido"),
      T("08:16:07 · INFO · el usuario reporta que no inició sesión", "08:16:07 · INFO · user reports they did not sign in", "08:16:07 · ИНФО · пользователь сообщил, что не входил", "08:16:07 · INFO · Nutzer meldet, dass er sich nicht angemeldet hat", "08:16:07 · INFO · l’utilisateur nie s’être connecté", "08:16:07 · INFO · usuário informa que não iniciou sessão")
    ],
    alerts: [
      T("Varias credenciales incorrectas antes de un acceso exitoso.", "Several rejected credentials followed by a successful sign-in.", "Несколько неверных учётных данных перед успешным входом.", "Mehrere falsche Zugangsdaten vor einer erfolgreichen Anmeldung.", "Plusieurs identifiants refusés avant une connexion réussie.", "Várias credenciais recusadas antes de um login bem-sucedido."),
      T("Dispositivo nuevo y reporte directo del usuario.", "New device and direct report from the user.", "Новое устройство и прямое сообщение пользователя.", "Neues Gerät und direkte Meldung des Nutzers.", "Nouvel appareil et signalement direct de l’utilisateur.", "Novo dispositivo e relato direto da pessoa usuária.")
    ],
    evidence: [
      T("El factor MFA se aprobó desde una sesión que el usuario no reconoce.", "MFA was approved from a session the user does not recognize.", "MFA подтверждена в сессии, которую пользователь не узнаёт.", "MFA wurde in einer dem Nutzer unbekannten Sitzung bestätigt.", "Le MFA a été validé depuis une session inconnue de l’utilisateur.", "O MFA foi aprovado em uma sessão que a pessoa não reconhece."),
      T("No hay aviso de mantenimiento ni viaje asociado a esta cuenta.", "There is no maintenance notice or travel associated with this account.", "Для этой учётной записи нет уведомления о работах или поездке.", "Für dieses Konto gibt es keinen Wartungshinweis und keine Reise.", "Aucun avis de maintenance ni déplacement n’est associé à ce compte.", "Não há aviso de manutenção nem viagem associado à conta.")
    ],
    hypotheses: [
      { id: "compromise", label: T("Posible uso no autorizado de la cuenta", "Possible unauthorized account use", "Возможно, учётная запись использована без разрешения", "Möglicherweise unbefugte Kontonutzung", "Utilisation potentiellement non autorisée du compte", "Possível uso não autorizado da conta") },
      { id: "maintenance", label: T("Acceso rutinario de mantenimiento aprobado", "Approved routine maintenance access", "Разрешённый плановый доступ для обслуживания", "Genehmigter routinemäßiger Wartungszugriff", "Accès de maintenance prévu et autorisé", "Acesso de manutenção de rotina autorizado") },
      { id: "mistake", label: T("Error de registro sin acceso real", "Logging error with no actual sign-in", "Ошибка журнала без реального входа", "Protokollierungsfehler ohne tatsächliche Anmeldung", "Erreur de journal sans connexion réelle", "Erro de registro sem login real") }
    ],
    actions: [
      { id: "contain", label: T("Avisar al responsable, conservar registros y aplicar el plan aprobado de protección de la cuenta.", "Notify the owner, preserve logs, and follow the approved account-protection procedure.", "Уведомить ответственного, сохранить журналы и выполнить утверждённый план защиты учётной записи.", "Verantwortliche informieren, Protokolle sichern und den genehmigten Kontoschutz befolgen.", "Alerter le responsable, préserver les journaux et suivre la procédure approuvée de protection du compte.", "Avisar a pessoa responsável, preservar registros e seguir o plano aprovado de proteção da conta.") },
      { id: "ignore", label: T("Cerrar la alerta porque la contraseña correcta indica que el acceso era legítimo.", "Close the alert because a correct password means the sign-in was legitimate.", "Закрыть оповещение: верный пароль якобы доказывает легитимность входа.", "Alarm schließen, weil ein richtiges Passwort angeblich einen legitimen Zugriff beweist.", "Fermer l’alerte car le bon mot de passe prouverait que l’accès est légitime.", "Fechar o alerta porque a senha correta provaria que o acesso era legítimo.") },
      { id: "broadcast", label: T("Enviar los registros completos a un canal público para pedir ayuda.", "Post the full logs in a public channel to ask for help.", "Опубликовать полные журналы в открытом канале для просьбы о помощи.", "Vollständige Protokolle in einem öffentlichen Kanal veröffentlichen.", "Publier les journaux complets dans un canal public pour demander de l’aide.", "Publicar os registros completos em um canal público para pedir ajuda.") }
    ],
    hypothesisHint: T("Compara los intentos fallidos, el dispositivo nuevo y lo que confirmó la persona titular.", "Compare the failed attempts, new device, and what the account owner confirmed.", "Сопоставьте неудачные попытки, новое устройство и подтверждение владельца учётной записи.", "Vergleiche Fehlversuche, neues Gerät und die Bestätigung des Kontoinhabers.", "Comparez les échecs, le nouvel appareil et la confirmation du titulaire.", "Compare as tentativas falhas, o novo dispositivo e a confirmação da pessoa titular."),
    actionHint: T("Preserva la evidencia, limita el riesgo con el procedimiento aprobado y avisa al responsable.", "Preserve evidence, limit risk through the approved procedure, and notify the owner.", "Сохраните доказательства, ограничьте риск по утверждённой процедуре и уведомите ответственного.", "Beweise sichern, Risiko nach genehmigtem Verfahren begrenzen und Verantwortliche informieren.", "Préservez les éléments, limitez le risque selon la procédure approuvée et alertez le responsable.", "Preserve evidências, limite o risco pelo procedimento aprovado e avise a pessoa responsável."),
    diagnosis: T("La secuencia y el reporte del usuario hacen más probable un uso no autorizado. Un acceso exitoso no demuestra por sí solo que sea legítimo.", "The sequence and user report make unauthorized use more likely. A successful sign-in alone does not prove legitimacy.", "Последовательность событий и сообщение пользователя указывают на вероятное использование без разрешения. Успешный вход сам по себе не доказывает легитимность.", "Abfolge und Nutzermeldung sprechen eher für unbefugte Nutzung. Eine erfolgreiche Anmeldung beweist allein keine Legitimität.", "La séquence et le signalement suggèrent un usage non autorisé. Une connexion réussie ne prouve pas à elle seule sa légitimité.", "A sequência e o relato indicam provável uso não autorizado. Um login bem-sucedido, sozinho, não prova legitimidade."),
    responseExplanation: T("La respuesta adecuada conserva evidencias, notifica al responsable y utiliza únicamente el procedimiento autorizado de contención.", "A sound response preserves evidence, alerts the owner, and uses only the authorized containment procedure.", "Надлежащая реакция сохраняет доказательства, уведомляет ответственного и использует только разрешённую процедуру сдерживания.", "Eine gute Reaktion sichert Beweise, informiert Verantwortliche und nutzt nur das genehmigte Eindämmungsverfahren.", "Une réponse adaptée préserve les éléments, alerte le responsable et suit uniquement la procédure de confinement autorisée.", "Uma resposta adequada preserva evidências, avisa a pessoa responsável e usa somente o procedimento autorizado de contenção."),
    ignoredConsequence: T("La señal queda sin investigar y la sesión sospechosa continúa sin revisión.", "The signal remains uninvestigated and the suspicious session is not reviewed.", "Сигнал остаётся без проверки, подозрительная сессия не рассмотрена.", "Das Signal bleibt ungeprüft und die verdächtige Sitzung wird nicht untersucht.", "Le signal reste sans enquête et la session suspecte n’est pas examinée.", "O sinal fica sem investigação e a sessão suspeita não é revisada."),
    publicConsequence: T("Publicar registros puede exponer datos del caso. Usa solo canales internos aprobados.", "Posting logs may expose case data. Use approved internal channels only.", "Публикация журналов может раскрыть данные дела. Используйте только утверждённые внутренние каналы.", "Veröffentlichte Protokolle können Falldaten offenlegen. Nur genehmigte interne Kanäle nutzen.", "Publier les journaux peut exposer des données. Utilisez uniquement les canaux internes approuvés.", "Publicar registros pode expor dados do caso. Use apenas canais internos aprovados.")
  };

  const PHISH = {
    title: T("Detective de phishing", "Phishing detective", "Детектив фишинга", "Phishing-Detektiv", "Détective du phishing", "Detetive de phishing"),
    description: T("Inspecciona tres correos de capacitación. Los destinos son texto ficticio y nunca se pueden abrir.", "Inspect three training emails. Destinations are fictional plain text and cannot be opened.", "Изучите три учебных письма. Адреса вымышленные, показаны текстом и не открываются.", "Untersuche drei Trainings-E-Mails. Ziele sind fiktiver Klartext und nicht anklickbar.", "Examinez trois courriels d’entraînement. Les destinations sont fictives, en texte brut et inactives.", "Inspecione três e-mails de treinamento. Os destinos são texto fictício e não podem ser abertos."),
    emails: [
      {
        sender: "security@paypaI-support.invalid",
        subject: T("Acción inmediata: confirma tu cuenta", "Immediate action: confirm your account", "Срочно: подтвердите учётную запись", "Sofort handeln: Konto bestätigen", "Action immédiate : confirmez votre compte", "Ação imediata: confirme sua conta"),
        body: T("Tu cuenta se suspenderá en 15 minutos. Confirma la contraseña para evitar el bloqueo.", "Your account will be suspended in 15 minutes. Confirm your password to prevent the lockout.", "Учётная запись будет заблокирована через 15 минут. Подтвердите пароль.", "Dein Konto wird in 15 Minuten gesperrt. Bestätige dein Passwort.", "Votre compte sera suspendu dans 15 minutes. Confirmez votre mot de passe.", "Sua conta será suspensa em 15 minutos. Confirme sua senha."),
        link: "https://accounts-paypal.invalid/verify",
        suspicious: true,
        flags: ["sender", "urgency", "link"],
        explanation: T("El dominio del remitente imita una marca, crea urgencia y pide una contraseña en un destino ajeno. No uses el enlace; reporta el mensaje por el canal oficial.", "The sender domain imitates a brand, creates urgency, and requests a password at an unrelated destination. Do not use the link; report the message through the official channel.", "Домен отправителя имитирует бренд, создаёт срочность и запрашивает пароль на постороннем сайте. Не переходите по ссылке; сообщите о письме официальным способом.", "Die Absenderdomain imitiert eine Marke, erzeugt Zeitdruck und fragt auf einer fremden Seite nach dem Passwort. Link nicht verwenden; Nachricht offiziell melden.", "Le domaine imite une marque, crée l’urgence et demande un mot de passe sur une destination sans rapport. N’utilisez pas le lien ; signalez le message officiellement.", "O domínio imita uma marca, cria urgência e pede senha em um destino sem relação. Não use o link; reporte a mensagem pelo canal oficial."),
        hint: T("Compara cuidadosamente las letras del dominio con el servicio mencionado y busca presión de tiempo.", "Compare the domain spelling with the named service and look for time pressure.", "Сравните написание домена с названием сервиса и обратите внимание на давление временем.", "Vergleiche die Domain mit dem genannten Dienst und achte auf Zeitdruck.", "Comparez le domaine au service cité et repérez la pression temporelle.", "Compare o domínio ao serviço citado e procure pressão de tempo.")
      },
      {
        sender: "service-desk@training.example.invalid",
        subject: T("Aviso de mantenimiento programado", "Scheduled maintenance notice", "Уведомление о плановом обслуживании", "Hinweis zu geplanten Wartungsarbeiten", "Avis de maintenance planifiée", "Aviso de manutenção programada"),
        body: T("La ventana de mantenimiento será el sábado de 02:00 a 02:30. No se requiere responder ni introducir credenciales.", "The maintenance window is Saturday from 02:00 to 02:30. No reply or credentials are required.", "Окно обслуживания — в субботу с 02:00 до 02:30. Ответ и учётные данные не нужны.", "Das Wartungsfenster ist Samstag von 02:00 bis 02:30. Antwort und Zugangsdaten sind nicht erforderlich.", "La maintenance est prévue samedi de 02 h 00 à 02 h 30. Aucune réponse ni identifiant n’est demandé.", "A janela de manutenção será sábado, das 02:00 às 02:30. Não é necessário responder nem informar credenciais."),
        link: "https://portal.training.example.invalid/status",
        suspicious: false,
        flags: [],
        explanation: T("El aviso es informativo, no exige acción urgente ni credenciales y usa el portal de capacitación esperado. Aun así, verifica avisos por canales conocidos.", "This notice is informational, requests no urgent action or credentials, and uses the expected training portal. Still verify notices through known channels.", "Уведомление носит информационный характер, не требует срочных действий или пароля и использует ожидаемый учебный портал. Всё равно проверяйте сообщения известным способом.", "Die Nachricht informiert nur, verlangt weder Eile noch Zugangsdaten und verwendet das erwartete Trainingsportal. Hinweise trotzdem über bekannte Wege prüfen.", "Ce message est informatif, sans urgence ni demande d’identifiants, et utilise le portail prévu. Vérifiez néanmoins les avis par un canal connu.", "O aviso é informativo, não pede ação urgente nem credenciais e usa o portal esperado. Ainda assim, confirme avisos por canais conhecidos."),
        hint: T("Busca solicitudes de contraseña, urgencia y discrepancias; un enlace de texto no es automáticamente malicioso.", "Look for password requests, urgency, and mismatches; a text link is not automatically malicious.", "Ищите запросы пароля, срочность и несоответствия; текстовая ссылка не всегда вредоносна.", "Achte auf Passwortabfragen, Dringlichkeit und Abweichungen; ein Textlink ist nicht automatisch schädlich.", "Repérez les demandes de mot de passe, l’urgence et les incohérences ; un lien texte n’est pas automatiquement suspect.", "Procure pedidos de senha, urgência e divergências; um link em texto não é automaticamente malicioso.")
      },
      {
        sender: "hr@training.example.invalid",
        subject: T("Último aviso: nómina pendiente", "Final notice: payroll pending", "Последнее предупреждение: расчётный лист", "Letzte Mahnung: Gehaltsabrechnung offen", "Dernier avis : paie en attente", "Último aviso: folha pendente"),
        body: T("Abre el archivo comprimido adjunto antes de hoy para conservar el acceso a tu nómina.", "Open the attached archive before today to retain access to your payroll.", "Откройте архив во вложении сегодня, чтобы сохранить доступ к расчётному листу.", "Öffne das angehängte Archiv noch heute, um den Zugriff auf deine Gehaltsabrechnung zu behalten.", "Ouvrez l’archive jointe aujourd’hui pour conserver l’accès à votre fiche de paie.", "Abra o arquivo compactado anexo hoje para manter o acesso à sua folha de pagamento."),
        link: T("Sin enlace · se menciona un adjunto comprimido", "No link · a compressed attachment is mentioned", "Ссылки нет · упоминается сжатое вложение", "Kein Link · ein komprimierter Anhang wird erwähnt", "Aucun lien · une pièce jointe compressée est mentionnée", "Sem link · há menção a um anexo compactado"),
        suspicious: true,
        flags: ["urgency", "attachment"],
        explanation: T("El mensaje combina presión y un adjunto inesperado. Confirma cualquier aviso de nómina mediante el portal interno conocido; no abras el archivo.", "The message combines pressure with an unexpected attachment. Verify payroll notices through the known internal portal; do not open the file.", "В письме сочетаются давление и неожиданное вложение. Проверьте уведомление через известный внутренний портал; не открывайте файл.", "Die Nachricht verbindet Druck mit einem unerwarteten Anhang. Gehaltsmeldungen über das bekannte Portal prüfen; Datei nicht öffnen.", "Le message associe pression et pièce jointe inattendue. Vérifiez via le portail interne connu ; n’ouvrez pas le fichier.", "A mensagem combina pressão e anexo inesperado. Confirme pelo portal interno conhecido; não abra o arquivo."),
        hint: T("Una fecha límite y un archivo no solicitado son señales que conviene verificar por separado.", "An unexpected deadline and unsolicited file are signals to verify independently.", "Неожиданный срок и незапрошенный файл следует проверять независимо.", "Eine unerwartete Frist und eine unaufgeforderte Datei sollten getrennt geprüft werden.", "Une échéance inattendue et un fichier non sollicité doivent être vérifiés séparément.", "Um prazo inesperado e um arquivo não solicitado devem ser verificados separadamente.")
      }
    ]
  };

  const HARDENING = {
    title: T("Fortificación de servidores", "Server hardening", "Укрепление серверов", "Serversicherung", "Renforcement des serveurs", "Fortificação de servidores"),
    description: T("Prioriza controles para un servidor de capacitación ficticio. No se configura ni se modifica ningún equipo.", "Prioritize controls for a fictional training server. No device is configured or changed.", "Расставьте приоритеты мер для вымышленного учебного сервера. Устройства не настраиваются и не изменяются.", "Priorisiere Maßnahmen für einen fiktiven Trainingsserver. Kein Gerät wird konfiguriert oder geändert.", "Priorisez les mesures pour un serveur d’entraînement fictif. Aucun appareil n’est configuré ni modifié.", "Priorize controles para um servidor fictício de treinamento. Nenhum dispositivo é configurado ou alterado."),
    summary: T("Servidor de laboratorio · exposición revisada por el equipo · sin incidentes confirmados", "Lab server · exposure reviewed by the team · no confirmed incident", "Учебный сервер · команда проверила экспозицию · подтверждённых инцидентов нет", "Labserver · Exposition vom Team geprüft · keine bestätigten Vorfälle", "Serveur de labo · exposition examinée · aucun incident confirmé", "Servidor de laboratório · exposição revisada pela equipe · sem incidentes confirmados"),
    controls: [
      { id: "patches", title: T("Aplicar actualizaciones verificadas", "Apply verified updates", "Установить проверенные обновления", "Geprüfte Updates einspielen", "Appliquer les mises à jour vérifiées", "Aplicar atualizações verificadas"), current: T("Pendientes", "Pending", "Ожидают установки", "Ausstehend", "En attente", "Pendentes"), detail: T("Probar el cambio y seguir el proceso de mantenimiento.", "Test the change and follow the maintenance process.", "Проверить изменение и следовать плану обслуживания.", "Änderung testen und Wartungsprozess befolgen.", "Tester le changement et suivre la procédure de maintenance.", "Testar a alteração e seguir o processo de manutenção.") },
      { id: "privileges", title: T("Asignar cuentas individuales y mínimo privilegio", "Use individual accounts and least privilege", "Использовать отдельные учётные записи и минимум привилегий", "Individuelle Konten und minimale Rechte verwenden", "Utiliser des comptes individuels et le moindre privilège", "Usar contas individuais e privilégio mínimo"), current: T("Cuenta administrativa compartida", "Shared administrator account", "Общая учётная запись администратора", "Gemeinsames Administratorkonto", "Compte administrateur partagé", "Conta administrativa compartilhada"), detail: T("Limitar permisos según la función y revisar accesos.", "Limit permissions by role and review access.", "Ограничить права по роли и пересмотреть доступ.", "Rechte rollenbasiert begrenzen und Zugriffe prüfen.", "Limiter les droits selon le rôle et revoir les accès.", "Limitar permissões por função e revisar acessos.") },
      { id: "logs", title: T("Activar registros y revisión periódica", "Enable logs and regular review", "Включить журналы и регулярную проверку", "Protokollierung und regelmäßige Prüfung aktivieren", "Activer les journaux et leur revue régulière", "Ativar registros e revisão periódica"), current: T("Registro de auditoría desactivado", "Audit logging disabled", "Журнал аудита отключён", "Auditprotokollierung deaktiviert", "Journalisation d’audit désactivée", "Registro de auditoria desativado"), detail: T("Registrar eventos importantes sin guardar secretos.", "Record important events without storing secrets.", "Записывать важные события, не сохраняя секреты.", "Wichtige Ereignisse protokollieren, keine Geheimnisse speichern.", "Consigner les événements utiles sans stocker de secrets.", "Registrar eventos importantes sem armazenar segredos.") },
      { id: "backups", title: T("Probar copias de seguridad y restauración", "Test backups and restoration", "Проверить резервное копирование и восстановление", "Backups und Wiederherstellung testen", "Tester les sauvegardes et la restauration", "Testar backups e restauração"), current: T("Copia reciente sin prueba de restauración", "Recent backup with no restore test", "Свежая копия без теста восстановления", "Aktuelles Backup ohne Wiederherstellungstest", "Sauvegarde récente sans test de restauration", "Backup recente sem teste de restauração"), detail: T("Validar una restauración en un entorno de prueba aislado.", "Validate a restore in an isolated test environment.", "Проверить восстановление в изолированной тестовой среде.", "Wiederherstellung in isolierter Testumgebung prüfen.", "Valider une restauration dans un environnement de test isolé.", "Validar a restauração em ambiente de teste isolado.") },
      { id: "mfa", title: T("Exigir autenticación multifactor", "Require multi-factor authentication", "Требовать многофакторную аутентификацию", "Mehr-Faktor-Authentifizierung verlangen", "Exiger l’authentification multifacteur", "Exigir autenticação multifator"), current: T("No requerida para cuentas administrativas", "Not required for administrator accounts", "Для администраторов не требуется", "Für Administratorkonten nicht erforderlich", "Non exigée pour les comptes administrateurs", "Não exigida para contas administrativas"), detail: T("Aplicar MFA mediante el proceso de identidad aprobado.", "Enforce MFA through the approved identity process.", "Включить MFA в рамках утверждённого процесса управления учётными записями.", "MFA über den genehmigten Identitätsprozess erzwingen.", "Appliquer le MFA via le processus d’identité approuvé.", "Exigir MFA pelo processo de identidade aprovado.") }
    ],
    priorityHint: T("Los permisos compartidos amplían el impacto; revisa primero la actualización verificada y protege las cuentas administrativas.", "Shared privileges increase impact; review verified updates and protect administrator accounts first.", "Общие привилегии увеличивают возможный ущерб; сначала проверьте обновления и защиту администраторов.", "Gemeinsame Rechte erhöhen die Auswirkungen; prüfe zuerst Updates und Administratorkonten.", "Les privilèges partagés amplifient l’impact ; examinez d’abord les mises à jour et les comptes administrateurs.", "Privilégios compartilhados ampliam o impacto; revise atualizações e proteja contas administrativas primeiro."),
    explanation: T("La fortificación combina correcciones verificadas, acceso individual de mínimo privilegio, registros útiles, recuperación probada y MFA. La primera prioridad indicada en este caso es actualizar tras la validación.", "Hardening combines verified fixes, individual least-privilege access, useful logs, tested recovery, and MFA. In this case, the first priority is a validated update.", "Укрепление включает проверенные исправления, индивидуальный доступ с минимумом прав, полезные журналы, проверенное восстановление и MFA. В этом сценарии сначала следует проверить обновления.", "Härtung kombiniert geprüfte Updates, individuelle Minimalrechte, aussagekräftige Protokolle, getestete Wiederherstellung und MFA. Hier haben validierte Updates zuerst Priorität.", "Le renforcement associe correctifs vérifiés, accès individuel au moindre privilège, journaux utiles, restauration testée et MFA. Ici, la priorité initiale est une mise à jour validée.", "Fortificação combina correções verificadas, acesso individual com privilégio mínimo, registros úteis, recuperação testada e MFA. Neste caso, a prioridade inicial é uma atualização validada.")
  };

  const LOGS = {
    title: T("Detective de logs", "Log detective", "Детектив журналов", "Log-Detektiv", "Détective des journaux", "Detetive de logs"),
    description: T("Filtra eventos ficticios, selecciona señales relacionadas y construye una cronología de investigación.", "Filter fictional events, select related signals, and build an investigation timeline.", "Фильтруйте вымышленные события, отмечайте связанные сигналы и составляйте хронологию.", "Filtere fiktive Ereignisse, wähle zusammenhängende Hinweise und erstelle eine Zeitleiste.", "Filtrez des événements fictifs, sélectionnez les signaux liés et construisez une chronologie.", "Filtre eventos fictícios, selecione sinais relacionados e monte uma cronologia."),
    events: [
      { id: "l1", time: "08:01:14", minute: 481, severity: "info", type: "backup", relevant: false, text: T("Copia de respaldo completada en el entorno de prueba.", "Backup completed in the test environment.", "Резервное копирование завершено в тестовой среде.", "Backup in der Testumgebung abgeschlossen.", "Sauvegarde terminée dans l’environnement de test.", "Backup concluído no ambiente de teste.") },
      { id: "l2", time: "08:07:02", minute: 487, severity: "warning", type: "auth", relevant: true, text: T("Inicio de sesión fallido para analyst-demo.", "Failed sign-in for analyst-demo.", "Неудачный вход analyst-demo.", "Fehlgeschlagene Anmeldung für analyst-demo.", "Échec de connexion pour analyst-demo.", "Falha de login para analyst-demo.") },
      { id: "l3", time: "08:08:11", minute: 488, severity: "warning", type: "auth", relevant: true, text: T("Quinto intento fallido para analyst-demo desde el mismo perfil nuevo.", "Fifth failed attempt for analyst-demo from the same new profile.", "Пятая неудачная попытка analyst-demo с того же нового профиля.", "Fünfter Fehlversuch für analyst-demo vom selben neuen Profil.", "Cinquième échec pour analyst-demo depuis le même nouveau profil.", "Quinta tentativa falha para analyst-demo do mesmo perfil novo.") },
      { id: "l4", time: "08:09:33", minute: 489, severity: "high", type: "auth", relevant: true, text: T("Inicio correcto de analyst-demo desde un dispositivo no registrado.", "Successful analyst-demo sign-in from an unregistered device.", "Успешный вход analyst-demo с незарегистрированного устройства.", "Erfolgreiche Anmeldung von analyst-demo mit nicht registriertem Gerät.", "Connexion réussie de analyst-demo depuis un appareil non enregistré.", "Login bem-sucedido de analyst-demo em dispositivo não registrado.") },
      { id: "l5", time: "08:12:06", minute: 492, severity: "high", type: "access", relevant: true, text: T("Cambio de rol de solo lectura a administrador en la cuenta demo.", "Role changed from read-only to administrator on the demo account.", "Для демо-учётной записи изменена роль: только чтение → администратор.", "Rolle des Demokontos von Nur-Lesen zu Administrator geändert.", "Rôle du compte démo passé de lecture seule à administrateur.", "Função da conta de demonstração alterada de somente leitura para administradora.") },
      { id: "l6", time: "08:14:48", minute: 494, severity: "info", type: "backup", relevant: false, text: T("Verificación automática de integridad completada.", "Automated integrity check completed.", "Автоматическая проверка целостности завершена.", "Automatische Integritätsprüfung abgeschlossen.", "Vérification automatique d’intégrité terminée.", "Verificação automática de integridade concluída.") },
      { id: "l7", time: "08:18:20", minute: 498, severity: "info", type: "configuration", relevant: false, text: T("Tarea de actualización programada en el servidor de pruebas.", "Scheduled update task on the test server.", "Запланировано обновление тестового сервера.", "Geplante Update-Aufgabe auf dem Testserver.", "Tâche de mise à jour planifiée sur le serveur de test.", "Tarefa de atualização agendada no servidor de testes.") },
      { id: "l8", time: "08:22:05", minute: 502, severity: "info", type: "auth", relevant: false, text: T("Inicio de sesión habitual del equipo de guardia.", "Routine sign-in by the on-call team.", "Обычный вход дежурной команды.", "Reguläre Anmeldung des Bereitschaftsteams.", "Connexion habituelle de l’équipe d’astreinte.", "Login habitual da equipe de plantão.") }
    ],
    hintOne: T("Busca una secuencia y no una alerta aislada; conserva el orden temporal.", "Look for a sequence, not a single alert; preserve the time order.", "Ищите последовательность, а не отдельное оповещение; соблюдайте порядок времени.", "Suche nach einer Abfolge statt einer einzelnen Warnung und beachte die Zeit.", "Cherchez une séquence plutôt qu’une alerte isolée et respectez l’ordre temporel.", "Procure uma sequência, não um alerta isolado; preserve a ordem temporal."),
    hintTwo: T("Relaciona fallos de autenticación con el acceso nuevo y el posterior cambio de permisos.", "Connect authentication failures to the new sign-in and the later permission change.", "Свяжите ошибки входа с новым успешным входом и последующим изменением прав.", "Verbinde Anmeldefehler mit dem neuen Zugriff und der späteren Rechteänderung.", "Reliez les échecs d’authentification à la nouvelle connexion puis au changement de droits.", "Relacione falhas de autenticação ao novo login e à mudança de permissões."),
    explanation: T("La cronología relevante es: intentos fallidos (08:07 y 08:08), acceso desde dispositivo nuevo (08:09) y elevación de rol (08:12). Los eventos se correlacionan en este caso ficticio; verifica siempre el contexto.", "The relevant timeline is failed attempts (08:07 and 08:08), a new-device sign-in (08:09), then a role elevation (08:12). These events are correlated in this fictional case; always verify context.", "Важная хронология: неудачные попытки (08:07 и 08:08), вход с нового устройства (08:09), затем повышение роли (08:12). В этом вымышленном случае события связаны; всегда проверяйте контекст.", "Die relevante Abfolge: Fehlversuche (08:07 und 08:08), Anmeldung von neuem Gerät (08:09), dann Rechteausweitung (08:12). Im fiktiven Fall hängen sie zusammen; Kontext immer prüfen.", "Chronologie utile : échecs (08:07 et 08:08), connexion depuis un nouvel appareil (08:09), puis élévation de rôle (08:12). Ces événements sont liés dans ce cas fictif ; vérifiez toujours le contexte.", "Cronologia relevante: falhas (08:07 e 08:08), login de novo dispositivo (08:09) e elevação de função (08:12). Os eventos se relacionam neste caso fictício; sempre confirme o contexto.")
  };

  const ESCAPE = {
    title: T("Escape Room · Incidente digital", "Escape Room · Digital incident", "Квест-комната · Цифровой инцидент", "Escape Room · Digitaler Vorfall", "Escape game · Incident numérique", "Escape room · Incidente digital"),
    description: T("Resuelve tres decisiones defensivas consecutivas para guiar al equipo por un incidente ficticio.", "Solve three consecutive defensive decisions to guide a team through a fictional incident.", "Решите три последовательные защитные задачи в вымышленном инциденте.", "Löse drei aufeinanderfolgende Abwehrentscheidungen in einem fiktiven Vorfall.", "Résolvez trois décisions défensives successives dans un incident fictif.", "Resolva três decisões defensivas seguidas em um incidente fictício."),
    stages: [
      {
        prompt: T("Una persona recibe una solicitud MFA inesperada y no inició sesión. ¿Qué debe hacer primero?", "Someone receives an unexpected MFA prompt and did not sign in. What should they do first?", "Пользователь получил неожиданный запрос MFA, но не входил. Что сделать сначала?", "Eine Person erhält eine unerwartete MFA-Abfrage und hat sich nicht angemeldet. Was zuerst?", "Une personne reçoit une demande MFA inattendue sans s’être connectée. Que faire d’abord ?", "Alguém recebe uma solicitação MFA inesperada sem ter feito login. O que fazer primeiro?"),
        options: [
          T("Rechazar la solicitud y reportarla por el canal de seguridad.", "Deny the prompt and report it through the security channel.", "Отклонить запрос и сообщить по каналу безопасности.", "Anfrage ablehnen und über den Sicherheitskanal melden.", "Refuser la demande et la signaler par le canal sécurité.", "Recusar a solicitação e reportar pelo canal de segurança."),
          T("Aprobarla para que deje de aparecer.", "Approve it to make it stop appearing.", "Одобрить запрос, чтобы он больше не появлялся.", "Genehmigen, damit die Meldung verschwindet.", "L’approuver pour faire disparaître la notification.", "Aprovar para a notificação parar de aparecer."),
          T("Ignorar el aviso y no informar a nadie.", "Ignore the prompt and tell no one.", "Игнорировать запрос и никому не сообщать.", "Meldung ignorieren und niemanden informieren.", "Ignorer la demande sans prévenir personne.", "Ignorar o aviso e não informar ninguém.")
        ],
        correct: 0,
        hint: T("Una solicitud que la persona no inició debe rechazarse y notificarse.", "A prompt the person did not initiate should be denied and reported.", "Запрос, который пользователь не инициировал, нужно отклонить и сообщить о нём.", "Eine nicht selbst ausgelöste Anfrage muss abgelehnt und gemeldet werden.", "Une demande non initiée doit être refusée et signalée.", "Uma solicitação não iniciada pela pessoa deve ser recusada e reportada."),
        explanation: T("Rechazar la solicitud evita autorizar un acceso no deseado; informar al equipo permite correlacionar el evento.", "Denying avoids approving unwanted access; reporting lets the team correlate the event.", "Отказ не разрешает нежелательный доступ, а сообщение поможет команде связать событие с другими сигналами.", "Ablehnen verhindert unerwünschten Zugriff; die Meldung hilft dem Team, Ereignisse zuzuordnen.", "Le refus évite un accès non souhaité ; le signalement aide l’équipe à corréler l’événement.", "Recusar evita autorizar acesso indesejado; o relato ajuda a equipe a correlacionar o evento.")
      },
      {
        prompt: T("El equipo confirma que la cuenta demo recibió varios avisos MFA inesperados. ¿Cómo preservar la investigación?", "The team confirms the demo account received several unexpected MFA prompts. How should the investigation be preserved?", "Команда подтвердила несколько неожиданных запросов MFA для демо-учётной записи. Как сохранить материалы расследования?", "Das Team bestätigt mehrere unerwartete MFA-Abfragen für das Demokonto. Wie bleibt die Untersuchung nachvollziehbar?", "L’équipe confirme plusieurs demandes MFA inattendues pour le compte démo. Comment préserver l’enquête ?", "A equipe confirma vários avisos MFA inesperados na conta demo. Como preservar a investigação?"),
        options: [
          T("Anotar horas y alertas, avisar al responsable y seguir el plan aprobado de protección de cuenta.", "Record times and alerts, notify the owner, and follow the approved account-protection plan.", "Зафиксировать время и оповещения, уведомить ответственного и следовать утверждённому плану защиты учётной записи.", "Zeiten und Warnungen dokumentieren, Verantwortliche informieren und den genehmigten Kontoschutz befolgen.", "Noter les heures et alertes, prévenir le responsable et suivre le plan approuvé de protection du compte.", "Registrar horários e alertas, avisar a pessoa responsável e seguir o plano aprovado de proteção da conta."),
          T("Compartir capturas con datos de cuenta en un chat público.", "Share screenshots containing account details in a public chat.", "Разместить снимки экрана с данными учётной записи в открытом чате.", "Screenshots mit Kontodaten in einem öffentlichen Chat teilen.", "Partager des captures contenant des données de compte dans un chat public.", "Compartilhar capturas com dados da conta em um chat público."),
          T("Marcar todos los avisos como falsos positivos sin revisarlos.", "Mark every prompt as a false positive without reviewing them.", "Пометить все запросы как ложные срабатывания без проверки.", "Alle Abfragen ohne Prüfung als Fehlalarm markieren.", "Classer toutes les demandes comme faux positifs sans les examiner.", "Marcar todos os avisos como falso positivo sem analisá-los.")
        ],
        correct: 0,
        hint: T("Registra evidencia mínima y usa el procedimiento interno; evita exponer datos de la cuenta.", "Record minimal evidence and use internal procedures; avoid exposing account data.", "Зафиксируйте минимум доказательств и следуйте внутренней процедуре; не раскрывайте данные учётной записи.", "Nur notwendige Belege dokumentieren und interne Verfahren nutzen; Kontodaten nicht offenlegen.", "Consignez le minimum utile et suivez la procédure interne ; n’exposez pas les données du compte.", "Registre apenas as evidências necessárias e siga o procedimento interno; não exponha dados da conta."),
        explanation: T("Una cronología mínima y el canal autorizado protegen la privacidad y permiten que el equipo responda de forma coordinada.", "A minimal timeline and authorized channel protect privacy and let the team respond consistently.", "Краткая хронология и утверждённый канал защищают конфиденциальность и помогают команде действовать согласованно.", "Eine knappe Zeitleiste und der genehmigte Kanal schützen Daten und ermöglichen abgestimmte Reaktionen.", "Une chronologie minimale et un canal autorisé protègent la confidentialité et coordonnent la réponse.", "Uma cronologia mínima e um canal autorizado protegem a privacidade e coordenam a resposta.")
      },
      {
        prompt: T("Tras la contención aprobada, ¿cómo recuperar el servicio de capacitación con seguridad?", "After approved containment, how should the training service be recovered safely?", "После утверждённого сдерживания как безопасно восстановить учебный сервис?", "Wie wird der Trainingsdienst nach genehmigter Eindämmung sicher wiederhergestellt?", "Après le confinement approuvé, comment rétablir le service de formation en sécurité ?", "Após a contenção aprovada, como recuperar o serviço de treinamento com segurança?"),
        options: [
          T("Verificar una copia conocida y probada, restaurar según el plan y revisar los controles antes de reabrir.", "Verify a known tested backup, restore under the plan, and review controls before reopening.", "Проверить известную протестированную копию, восстановить по плану и проверить меры защиты до открытия.", "Ein bekanntes getestetes Backup prüfen, planmäßig wiederherstellen und Kontrollen vor der Freigabe prüfen.", "Vérifier une sauvegarde connue et testée, restaurer selon le plan et contrôler les mesures avant réouverture.", "Verificar um backup conhecido e testado, restaurar conforme o plano e revisar controles antes de reabrir."),
          T("Elegir la copia más reciente sin verificarla y reabrir de inmediato.", "Use the newest backup without checking it and reopen immediately.", "Использовать самую свежую копию без проверки и немедленно открыть сервис.", "Das neueste Backup ungeprüft verwenden und sofort wieder öffnen.", "Utiliser la sauvegarde la plus récente sans vérification et rouvrir aussitôt.", "Usar o backup mais recente sem verificar e reabrir imediatamente."),
          T("Omitir la revisión y asumir que el incidente quedó resuelto.", "Skip review and assume the incident is resolved.", "Пропустить проверку и считать инцидент завершённым.", "Prüfung überspringen und den Vorfall als erledigt ansehen.", "Ignorer la vérification et supposer l’incident résolu.", "Pular a revisão e presumir que o incidente foi resolvido.")
        ],
        correct: 0,
        hint: T("La recuperación segura requiere una copia verificada y comprobaciones antes de reanudar el servicio.", "Safe recovery requires a verified backup and checks before resuming service.", "Безопасное восстановление требует проверенной копии и проверок до возобновления работы.", "Sichere Wiederherstellung braucht ein geprüftes Backup und Kontrollen vor der Freigabe.", "Une reprise sûre exige une sauvegarde vérifiée et des contrôles avant le retour au service.", "A recuperação segura exige backup verificado e checagens antes de retomar o serviço."),
        explanation: T("Restaurar desde una fuente validada y revisar los controles reduce el riesgo de reintroducir el problema.", "Restoring from a validated source and checking controls reduces the chance of reintroducing the issue.", "Восстановление из проверенного источника и проверка мер снижают риск повторного появления проблемы.", "Eine geprüfte Quelle und Kontrollprüfungen verringern das Risiko einer erneuten Störung.", "Une source validée et la vérification des contrôles réduisent le risque de réintroduire le problème.", "Restaurar de uma fonte validada e revisar controles reduz o risco de reintroduzir o problema.")
      }
    ],
    final: T("Incidente gestionado: señales reportadas, evidencia preservada y recuperación verificada. La práctica no contactó sistemas externos.", "Incident handled: signals reported, evidence preserved, and recovery verified. This exercise contacted no external systems.", "Инцидент обработан: сигналы переданы, доказательства сохранены, восстановление проверено. В упражнении внешние системы не затрагивались.", "Vorfall bearbeitet: Hinweise gemeldet, Belege gesichert und Wiederherstellung geprüft. Die Übung kontaktierte keine externen Systeme.", "Incident traité : signaux signalés, éléments préservés et reprise vérifiée. L’exercice n’a contacté aucun système externe.", "Incidente tratado: sinais reportados, evidências preservadas e recuperação verificada. O exercício não contatou sistemas externos.")
  };

  function text(value, language) {
    return Array.isArray(value) ? value[localeIndex(language)] || value[0] : String(value);
  }

  function exactSetMatch(actual, expected) {
    const left = new Set(actual);
    const right = new Set(expected);
    return left.size === right.size && [...right].every(value => left.has(value));
  }

  function scoreSOC(hypothesis, action, usedHint) {
    const correctHypothesis = hypothesis === "compromise";
    const correctAction = action === "contain";
    const percent = Math.max(0, Math.round((Number(correctHypothesis) + Number(correctAction)) * 50 - (usedHint ? 10 : 0)));
    return { percent, correctHypothesis, correctAction };
  }

  function scorePhishing(answers, cases = PHISH.emails) {
    let points = 0;
    for (let i = 0; i < cases.length; i++) {
      const answer = answers[i];
      if (!answer) continue;
      if (answer.suspicious === cases[i].suspicious) points++;
      if (exactSetMatch(answer.flags || [], cases[i].flags)) points++;
    }
    const maxPoints = cases.length * 2;
    const hints = answers.filter(answer => answer && answer.hintUsed).length;
    return { points, maxPoints, percent: Math.max(0, Math.round(points / maxPoints * 100 - hints * 5)) };
  }

  function scoreHardening(selected, priority, controls = HARDENING.controls) {
    const expected = new Set(controls.map(control => control.id));
    const chosen = new Set(selected);
    const correct = [...expected].filter(id => chosen.has(id)).length;
    const priorityCorrect = priority === "patches";
    const raw = (correct + Number(priorityCorrect)) / (expected.size + 1) * 100;
    return { percent: Math.round(raw), correct, total: expected.size, priorityCorrect };
  }

  function scoreLogs(selected, events = LOGS.events, hints = 0) {
    const relevant = new Set(events.filter(event => event.relevant).map(event => event.id));
    const chosen = new Set(selected);
    const correct = [...relevant].filter(id => chosen.has(id)).length;
    const falsePositives = [...chosen].filter(id => !relevant.has(id)).length;
    const percent = Math.max(0, Math.min(100, Math.round((correct - falsePositives) / relevant.size * 100 - hints * 10)));
    return { percent, correct, total: relevant.size, falsePositives };
  }

  function scoreEscape(attempts) {
    const total = ESCAPE.stages.length;
    const solved = attempts.filter(attempt => attempt && attempt.correct).length;
    const hints = attempts.reduce((sum, attempt) => sum + (attempt ? attempt.hints || 0 : 0), 0);
    const mistakes = attempts.reduce((sum, attempt) => sum + (attempt ? attempt.mistakes || 0 : 0), 0);
    return { percent: Math.max(0, Math.round(solved / total * 100 - hints * 5 - mistakes * 5)), solved, total };
  }

  const engine = Object.freeze({
    languages: LANGUAGES,
    copy: COPY,
    content: Object.freeze({ soc: SOC, phishing: PHISH, hardening: HARDENING, logs: LOGS, escape: ESCAPE }),
    labIds: Object.freeze(["soc", "phishing", "hardening", "logs", "escape"]),
    scoreSOC,
    scorePhishing,
    scoreHardening,
    scoreLogs,
    scoreEscape
  });
  if (typeof module === "object" && module.exports) module.exports = engine;

  if (!global.document) return;

  const state = {
    soc: { phase: 0, hypothesis: "", action: "", hint: false, needsSelection: false },
    phishing: { index: 0, selectedClass: null, flags: new Set(), answers: [], submitted: false, hint: false, done: false, needsClassification: false },
    hardening: { selected: new Set(), priority: "", hint: false, checked: false },
    logs: { severity: "all", time: "all", type: "all", selected: new Set(), hints: 0, checked: false },
    escape: { stage: 0, choice: null, attempts: [], hintLevel: 0, solved: false, done: false, needsChoice: false }
  };

  const html = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
  const currentLanguage = () => LANGUAGES.includes(global.document.documentElement.lang) ? global.document.documentElement.lang : "es";
  const c = (key, language) => text(COPY[key], language);
  const p = (key, language) => text(PHISH[key], language);
  const h = (key, language) => text(HARDENING[key], language);
  const l = (key, language) => text(LOGS[key], language);
  const e = (key, language) => text(ESCAPE[key], language);
  const safe = (value, language) => html(text(value, language));
  const button = (action, focusKey, label, value = "", active = false, extraClass = "") =>
    `<button type="button" class="lab-choice ${extraClass}" data-action="${action}" data-value="${html(value)}" data-focus-key="${focusKey}" aria-pressed="${active}">${label}</button>`;

  function labHeader(number, title, description, difficulty, progress, score, language) {
    return `<div class="lab-heading"><div><span class="lab-kicker">LAB ${number} · ${safe(title, language)}</span><h3>${safe(title, language)}</h3><p class="muted">${safe(description, language)}</p></div><span class="tag blue lab-difficulty">${safe(c("difficulty", language))}: ${safe(c(difficulty, language))}</span></div><div class="lab-progress" role="progressbar" aria-label="${safe(c("progress", language))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><span style="width:${progress}%"></span></div><p class="small muted">${safe(c("progress", language))}: ${progress}% <span class="lab-meter">${score === null ? "" : `${safe(c("score", language))}: ${score}%`}</span></p>`;
  }

  function renderSOC(language) {
    const s = state.soc;
    const score = s.phase < 2 ? null : scoreSOC(s.hypothesis, s.action, s.hint).percent;
    const progress = s.phase === 0 ? 20 : s.phase === 1 ? 60 : 100;
    const consequence = s.action === "contain" ? SOC.responseExplanation : s.action === "ignore" ? SOC.ignoredConsequence : SOC.publicConsequence;
    const content = s.phase === 2
      ? `<div class="result lab-feedback" role="status"><strong>${safe(score === 100 ? c("correct", language) : c("incorrect", language))} · ${safe(c("score", language))}: ${score}%</strong><p>${safe(SOC.diagnosis, language)}</p><p>${safe(SOC.responseExplanation, language)}</p><p>${safe(c("caseOutcome", language))}: ${safe(consequence, language)}</p><button type="button" class="btn secondary" data-action="soc-retry" data-focus-key="soc-retry">${safe(c("retry", language))}</button></div>`
      : `<div class="lab-panel"><h4>${safe(c("caseFile", language))}</h4><strong>${safe(SOC.caseTitle, language)}</strong><p>${safe(SOC.summary, language)}</p><h4>${safe(c("logs", language))}</h4><ul class="lab-records">${SOC.logLines.map(line => `<li>${safe(line, language)}</li>`).join("")}</ul><h4>${safe(c("alerts", language))}</h4><ul class="lab-records">${SOC.alerts.map(item => `<li class="warning">${safe(item, language)}</li>`).join("")}</ul><h4>${safe(c("evidence", language))}</h4><div class="lab-evidence">${SOC.evidence.map(item => `<div>${safe(item, language)}</div>`).join("")}</div></div>
        <h4>${safe(s.phase === 0 ? c("chooseHypothesis", language) : c("chooseResponse", language))}</h4>
        <div class="lab-choices" role="group" aria-label="${safe(s.phase === 0 ? c("hypothesis", language) : c("response", language))}">${(s.phase === 0 ? SOC.hypotheses : SOC.actions).map(option => button(s.phase === 0 ? "soc-hypothesis" : "soc-action", `soc-${option.id}`, safe(option.label, language), option.id, s.phase === 0 ? s.hypothesis === option.id : s.action === option.id)).join("")}</div>
        ${s.needsSelection ? `<p class="warning" role="status">${safe(c("selectOne", language))}</p>` : ""}
        ${s.hint ? `<p class="callout" role="status">${safe(s.phase === 0 ? SOC.hypothesisHint : SOC.actionHint, language)} ${safe(c("hintPenalty", language))}</p>` : ""}
        <div class="lab-actions">${button(s.phase === 0 ? "soc-submit-hypothesis" : "soc-submit-action", "soc-submit", safe(c("check", language)), "", false, "primary")}${button("soc-hint", "soc-hint", safe(c("hint", language)))}</div>`;
    return `<article class="card practical-lab" id="lab08-soc">${labHeader("08", SOC.title, SOC.description, "medium", progress, score, language)}${content}</article>`;
  }

  function phishingCaseFeedback(answer, mail, language) {
    const caseScore = scorePhishing([answer], [mail]);
    return `<div class="result lab-feedback" role="status"><strong>${safe(caseScore.percent >= 95 ? c("correct", language) : c("incorrect", language))} · ${safe(c("score", language))}: ${caseScore.percent}%</strong><p>${safe(mail.explanation, language)}</p><p>${safe(c("solution", language))}: ${safe(mail.suspicious ? c("suspicious", language) : c("legitimate", language))}</p></div>`;
  }

  function renderPhishing(language) {
    const s = state.phishing;
    const progress = s.done ? 100 : Math.round((s.index / PHISH.emails.length) * 100);
    if (s.done) {
      const result = scorePhishing(s.answers);
      return `<article class="card practical-lab" id="lab09-phishing">${labHeader("09", PHISH.title, PHISH.description, "medium", 100, result.percent, language)}<div class="result lab-feedback" role="status"><h4>${safe(c("scoreLabel", language))}: ${result.percent}%</h4>${safe(c("solution", language))}: ${safe(c("noExternal", language))}</div><button type="button" class="btn secondary" data-action="phish-retry" data-focus-key="phish-retry">${safe(c("retry", language))}</button></article>`;
    }
    const mail = PHISH.emails[s.index];
    const feedback = s.submitted ? phishingCaseFeedback(s.answers[s.index], mail, language) : "";
    const signals = [
      ["sender", "signalSender"], ["urgency", "signalUrgency"],
      ["link", "signalLink"], ["attachment", "signalAttachment"]
    ];
    const selection = s.submitted ? "" : `<fieldset class="lab-panel"><legend>${safe(c("inspectSignals", language))}</legend>${signals.map(([id, label]) => `<label class="lab-choice"><input type="checkbox" data-action="phish-flag" data-value="${id}" data-focus-key="phish-flag-${id}" ${s.flags.has(id) ? "checked" : ""}><span>${safe(c(label, language))}</span></label>`).join("")}</fieldset>
      <div class="lab-actions"><button type="button" class="btn primary" data-action="phish-check" data-focus-key="phish-check">${safe(c("check", language))}</button><button type="button" class="btn secondary" data-action="phish-hint" data-focus-key="phish-hint">${safe(c("hint", language))}</button></div>`;
    const classification = s.submitted ? "" : `<h4>${safe(c("classification", language))}</h4><div class="lab-actions">${button("phish-classify", "phish-suspicious", safe(c("suspicious", language)), "suspicious", s.selectedClass === true)}${button("phish-classify", "phish-legitimate", safe(c("legitimate", language)), "legitimate", s.selectedClass === false)}</div>${s.needsClassification ? `<p class="warning" role="status">${safe(c("selectOne", language))}</p>` : ""}`;
    return `<article class="card practical-lab" id="lab09-phishing">${labHeader("09", PHISH.title, PHISH.description, "medium", progress, null, language)}<p class="small muted">${safe(c("scenario", language))} ${s.index + 1}/${PHISH.emails.length} · ${safe(c("mailDetails", language))}</p><div class="lab-panel"><div class="lab-mail-header"><strong>${safe(c("sender", language))}</strong><span>${safe(mail.sender, language)}</span><strong>${safe(c("subject", language))}</strong><span>${safe(mail.subject, language)}</span><strong>${safe(c("message", language))}</strong><span>${safe(mail.body, language)}</span><strong>${safe(c("displayedLink", language))}</strong><code class="lab-url" dir="ltr">${safe(mail.link, language)}</code></div></div>${classification}${selection}${s.hint && !s.submitted ? `<p class="callout" role="status">${safe(mail.hint, language)} ${safe(c("hintPenalty", language))}</p>` : ""}${feedback}${s.submitted ? `<button type="button" class="btn primary" data-action="phish-next" data-focus-key="phish-next">${safe(s.index === PHISH.emails.length - 1 ? c("finish", language) : c("next", language))}</button>` : ""}</article>`;
  }

  function hardeningResult(language) {
    const s = state.hardening;
    const result = scoreHardening(s.selected, s.priority);
    const missing = HARDENING.controls.filter(control => !s.selected.has(control.id));
    return `<div class="result lab-feedback" role="status"><h4>${safe(c("hardeningScore", language))}: ${result.percent}%</h4><p>${safe(HARDENING.explanation, language)}</p>${missing.length ? `<p>${safe(c("incorrect", language))}: ${missing.map(control => safe(control.title, language)).join(" · ")}</p>` : `<p>${safe(c("correct", language))}: ${safe(c("controls", language))}</p>`}<p>${safe(c("firstPriority", language))}: ${safe(result.priorityCorrect ? c("correct", language) : c("incorrect", language))}</p></div>`;
  }

  function renderHardening(language) {
    const s = state.hardening;
    const progress = s.checked ? 100 : 35;
    const score = s.checked ? scoreHardening(s.selected, s.priority).percent : null;
    const controls = s.checked ? "" : `<fieldset class="lab-panel"><legend>${safe(c("controls", language))}</legend>${HARDENING.controls.map(control => `<label class="lab-choice"><input type="checkbox" data-action="hardening-control" data-value="${control.id}" data-focus-key="hardening-${control.id}" ${s.selected.has(control.id) ? "checked" : ""}><span><strong>${safe(control.title, language)}</strong><br><span class="small muted">${safe(c("currentState", language))}: ${safe(control.current, language)} · ${safe(control.detail, language)}</span></span></label>`).join("")}</fieldset>
      <label for="hardeningPriority">${safe(c("choosePriority", language))}</label><select class="field" id="hardeningPriority" data-action="hardening-priority" data-focus-key="hardening-priority"><option value="">—</option>${HARDENING.controls.map(control => `<option value="${control.id}" ${s.priority === control.id ? "selected" : ""}>${safe(control.title, language)}</option>`).join("")}</select><div class="lab-actions"><button type="button" class="btn primary" data-action="hardening-check" data-focus-key="hardening-check">${safe(c("check", language))}</button><button type="button" class="btn secondary" data-action="hardening-hint" data-focus-key="hardening-hint">${safe(c("hint", language))}</button></div>`;
    return `<article class="card practical-lab" id="lab10-hardening">${labHeader("10", HARDENING.title, HARDENING.description, "medium", progress, score, language)}<div class="lab-panel"><h4>${safe(c("scenario", language))}</h4><p>${safe(HARDENING.summary, language)}</p></div>${controls}${s.hint && !s.checked ? `<p class="callout" role="status">${safe(HARDENING.priorityHint, language)} ${safe(c("hintPenalty", language))}</p>` : ""}${s.checked ? `${hardeningResult(language)}<button type="button" class="btn secondary" data-action="hardening-retry" data-focus-key="hardening-retry">${safe(c("retry", language))}</button>` : ""}</article>`;
  }

  function filteredLogEvents(s) {
    return LOGS.events.filter(event => {
      const severityMatches = s.severity === "all" || event.severity === s.severity;
      const timeMatches = s.time === "all" || (s.time === "before" ? event.minute < 490 : event.minute >= 490);
      const typeMatches = s.type === "all" || event.type === s.type;
      return severityMatches && timeMatches && typeMatches;
    });
  }

  function eventTypeLabel(type, language) {
    return safe(c(type, language), language);
  }

  function renderLogs(language) {
    const s = state.logs;
    const progress = s.checked ? 100 : 30;
    const score = s.checked ? scoreLogs(s.selected, LOGS.events, s.hints).percent : null;
    const visible = filteredLogEvents(s);
    const rows = visible.map(event => `<tr><td><input type="checkbox" data-action="logs-select" data-value="${event.id}" data-focus-key="log-${event.id}" aria-label="${safe(c("choose", language))} ${event.time}" ${s.selected.has(event.id) ? "checked" : ""}></td><td dir="ltr">${event.time}</td><td>${safe(c(event.severity, language))}</td><td>${eventTypeLabel(event.type, language)}</td><td>${safe(event.text, language)}</td></tr>`).join("");
    const timeline = LOGS.events.filter(event => s.selected.has(event.id)).sort((a, b) => a.minute - b.minute);
    const filters = s.checked ? "" : `<div class="lab-filter-row lab-panel">${[
      ["severity", c("severity", language), [["all", c("all", language)], ["high", c("high", language)], ["warning", c("warning", language)], ["info", c("info", language)]]],
      ["time", c("timeRange", language), [["all", c("all", language)], ["before", c("before", language)], ["after", c("after", language)]]],
      ["type", c("eventType", language), [["all", c("all", language)], ["auth", c("auth", language)], ["access", c("access", language)], ["backup", c("backup", language)], ["configuration", c("configuration", language)]]]
    ].map(([filter, label, options]) => `<label>${safe(label, language)}<select class="field" data-action="logs-filter" data-filter="${filter}" data-focus-key="filter-${filter}">${options.map(([value, name]) => `<option value="${value}" ${s[filter] === value ? "selected" : ""}>${safe(name, language)}</option>`).join("")}</select></label>`).join("")}</div>`;
    const solution = s.checked ? `<div class="result lab-feedback" role="status"><h4>${safe(c("scoreLabel", language))}: ${score}%</h4><p>${safe(LOGS.explanation, language)}</p><p>${safe(c("solution", language))}: ${LOGS.events.filter(event => event.relevant).map(event => event.time).join(" → ")}</p><button type="button" class="btn secondary" data-action="logs-retry" data-focus-key="logs-retry">${safe(c("retry", language))}</button></div>` : `<div class="lab-actions"><button type="button" class="btn primary" data-action="logs-check" data-focus-key="logs-check">${safe(c("check", language))}</button><button type="button" class="btn secondary" data-action="logs-hint" data-focus-key="logs-hint">${safe(c("hint", language))}</button></div>`;
    let hint = "";
    if (s.hints > 0 && !s.checked) hint = `<p class="callout" role="status">${safe(s.hints === 1 ? LOGS.hintOne : LOGS.hintTwo, language)} ${safe(c("hintPenalty", language))}</p>`;
    return `<article class="card practical-lab" id="lab11-logs">${labHeader("11", LOGS.title, LOGS.description, "hard", progress, score, language)}${filters}<p class="small muted">${safe(c("noFilterChange", language))}</p><div class="lab-log-scroll"><table class="lab-log-table"><caption>${safe(c("logs", language))}</caption><thead><tr><th>${safe(c("choose", language))}</th><th>${safe(c("timeRange", language))}</th><th>${safe(c("severity", language))}</th><th>${safe(c("eventType", language))}</th><th>${safe(c("message", language))}</th></tr></thead><tbody>${rows || `<tr><td colspan="5">${safe(c("noEvents", language))}</td></tr>`}</tbody></table></div><div class="lab-panel"><h4>${safe(c("selectedEvents", language))}</h4>${timeline.length ? `<ol class="lab-timeline">${timeline.map(event => `<li><time>${event.time}</time> · ${safe(event.text, language)}</li>`).join("")}</ol>` : `<p class="muted">${safe(c("selectRelevant", language))}</p>`}</div>${hint}${solution}</article>`;
  }

  function escapeStageFeedback(language) {
    const s = state.escape;
    const stage = ESCAPE.stages[s.stage];
    const attempt = s.attempts[s.stage];
    if (!attempt) return "";
    return `<div class="result lab-feedback" role="status"><strong>${safe(attempt.correct ? c("correct", language) : c("incorrect", language))}</strong><p>${safe(stage.explanation, language)}</p><p>${safe(c("caseOutcome", language))}: ${safe(stage.explanation, language)}</p>${attempt.correct ? `<button type="button" class="btn primary" data-action="escape-next" data-focus-key="escape-next">${safe(s.stage === ESCAPE.stages.length - 1 ? c("finish", language) : c("next", language))}</button>` : ""}</div>`;
  }

  function renderEscape(language) {
    const s = state.escape;
    const progress = s.done ? 100 : Math.round((s.stage / ESCAPE.stages.length) * 100);
    const result = s.done ? scoreEscape(s.attempts) : null;
    if (s.done) return `<article class="card practical-lab" id="lab12-escape">${labHeader("12", ESCAPE.title, ESCAPE.description, "hard", 100, result.percent, language)}<div class="result lab-feedback" role="status"><h4>${safe(c("scoreLabel", language))}: ${result.percent}%</h4><p>${safe(ESCAPE.final, language)}</p><ol>${ESCAPE.stages.map(stage => `<li>${safe(stage.explanation, language)}</li>`).join("")}</ol><button type="button" class="btn secondary" data-action="escape-retry" data-focus-key="escape-retry">${safe(c("retry", language))}</button></div></article>`;
    const stage = ESCAPE.stages[s.stage];
    const attempt = s.attempts[s.stage];
    const choices = attempt && attempt.correct ? "" : `<div class="lab-choices" role="group" aria-label="${safe(c("choose", language))}">${stage.options.map((option, index) => button("escape-choice", `escape-choice-${index}`, safe(option, language), String(index), s.choice === index)).join("")}</div><div class="lab-actions"><button type="button" class="btn primary" data-action="escape-check" data-focus-key="escape-check">${safe(c("check", language))}</button><button type="button" class="btn secondary" data-action="escape-hint" data-focus-key="escape-hint">${safe(c("hint", language))}</button></div>`;
    const hint = s.hintLevel ? `<p class="callout" role="status">${safe(stage.hint, language)} ${safe(c("hintPenalty", language))}</p>` : "";
    const warning = s.needsChoice ? `<p class="warning" role="status">${safe(c("selectOne", language))}</p>` : "";
    return `<article class="card practical-lab lab-stage" id="lab12-escape">${labHeader("12", ESCAPE.title, ESCAPE.description, "hard", progress, null, language)}<p class="small muted">${safe(c("stage", language))} ${s.stage + 1}/${ESCAPE.stages.length}</p><div class="lab-panel"><h4>${safe(c("scenario", language))}</h4><p>${safe(stage.prompt, language)}</p></div>${choices}${warning}${hint}${escapeStageFeedback(language)}</article>`;
  }

  function render() {
    const root = global.document.getElementById("practicalLabs");
    if (!root) return;
    const language = currentLanguage();
    root.innerHTML = `<div class="practical-section-head"><h3 class="practical-section-title">${safe(c("sectionTitle", language))}</h3><p class="muted practical-section-intro">${safe(c("sectionIntro", language))}</p></div>${renderSOC(language)}${renderPhishing(language)}${renderHardening(language)}${renderLogs(language)}${renderEscape(language)}`;
  }

  function resetLab(id) {
    if (id === "soc") state.soc = { phase: 0, hypothesis: "", action: "", hint: false, needsSelection: false };
    if (id === "phishing") state.phishing = { index: 0, selectedClass: null, flags: new Set(), answers: [], submitted: false, hint: false, done: false, needsClassification: false };
    if (id === "hardening") state.hardening = { selected: new Set(), priority: "", hint: false, checked: false };
    if (id === "logs") state.logs = { severity: "all", time: "all", type: "all", selected: new Set(), hints: 0, checked: false };
    if (id === "escape") state.escape = { stage: 0, choice: null, attempts: [], hintLevel: 0, solved: false, done: false, needsChoice: false };
  }

  const root = global.document.getElementById("practicalLabs");
  if (!root) return;
  root.addEventListener("click", event => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    const { action, value } = control.dataset;
    switch (action) {
      case "soc-hypothesis":
        if (SOC.hypotheses.some(option => option.id === value)) {
          state.soc.hypothesis = value;
          state.soc.needsSelection = false;
        }
        break;
      case "soc-action":
        if (SOC.actions.some(option => option.id === value)) {
          state.soc.action = value;
          state.soc.needsSelection = false;
        }
        break;
      case "soc-submit-hypothesis":
        if (SOC.hypotheses.some(option => option.id === state.soc.hypothesis)) state.soc.phase = 1;
        else state.soc.needsSelection = true;
        break;
      case "soc-submit-action":
        if (SOC.actions.some(option => option.id === state.soc.action)) state.soc.phase = 2;
        else state.soc.needsSelection = true;
        break;
      case "soc-hint": state.soc.hint = true; break;
      case "soc-retry": resetLab("soc"); break;
      case "phish-classify":
        if (value === "suspicious" || value === "legitimate") {
          state.phishing.selectedClass = value === "suspicious";
          state.phishing.needsClassification = false;
        }
        break;
      case "phish-hint": state.phishing.hint = true; break;
      case "phish-check": {
        const s = state.phishing;
        if (s.selectedClass !== null) {
          s.answers[s.index] = { suspicious: s.selectedClass, flags: [...s.flags], hintUsed: s.hint };
          s.submitted = true;
        } else s.needsClassification = true;
        break;
      }
      case "phish-next": {
        const s = state.phishing;
        if (s.index + 1 >= PHISH.emails.length) s.done = true;
        else {
          s.index++;
          s.selectedClass = null;
          s.flags = new Set();
          s.submitted = false;
          s.hint = false;
          s.needsClassification = false;
        }
        break;
      }
      case "phish-retry": resetLab("phishing"); break;
      case "hardening-hint": state.hardening.hint = true; break;
      case "hardening-check": state.hardening.checked = true; break;
      case "hardening-retry": resetLab("hardening"); break;
      case "logs-hint": state.logs.hints = Math.min(2, state.logs.hints + 1); break;
      case "logs-check": state.logs.checked = true; break;
      case "logs-retry": resetLab("logs"); break;
      case "escape-choice": {
        const stage = ESCAPE.stages[state.escape.stage];
        const choice = value === "" ? Number.NaN : Number(value);
        if (Number.isInteger(choice) && choice >= 0 && choice < stage.options.length) {
          state.escape.choice = choice;
          state.escape.needsChoice = false;
        }
        break;
      }
      case "escape-hint": state.escape.hintLevel = Math.min(1, state.escape.hintLevel + 1); break;
      case "escape-check": {
        const s = state.escape;
        const stage = ESCAPE.stages[s.stage];
        if (Number.isInteger(s.choice) && s.choice >= 0 && s.choice < stage.options.length) {
          s.needsChoice = false;
          const previous = s.attempts[s.stage];
          const correct = s.choice === stage.correct;
          s.attempts[s.stage] = {
            correct,
            hints: s.hintLevel,
            mistakes: (previous ? previous.mistakes : 0) + Number(!correct)
          };
          if (correct) s.solved = true;
        } else s.needsChoice = true;
        break;
      }
      case "escape-next": {
        const s = state.escape;
        if (!s.attempts[s.stage]?.correct) return;
        if (s.stage + 1 >= ESCAPE.stages.length) s.done = true;
        else {
          s.stage++;
          s.choice = null;
          s.hintLevel = 0;
          s.solved = false;
          s.needsChoice = false;
        }
        break;
      }
      case "escape-retry": resetLab("escape"); break;
      default: return;
    }
    const focusKey = control.dataset.focusKey;
    render();
    if (focusKey) root.querySelector(`[data-focus-key="${focusKey}"]`)?.focus();
  });

  root.addEventListener("change", event => {
    const control = event.target.closest("[data-action]");
    if (!control) return;
    if (control.dataset.action === "phish-flag") {
      const flags = state.phishing.flags;
      if (control.checked) flags.add(control.dataset.value); else flags.delete(control.dataset.value);
    } else if (control.dataset.action === "hardening-control") {
      const selected = state.hardening.selected;
      if (control.checked) selected.add(control.dataset.value); else selected.delete(control.dataset.value);
    } else if (control.dataset.action === "hardening-priority") {
      state.hardening.priority = control.value;
    } else if (control.dataset.action === "logs-select") {
      if (control.checked) state.logs.selected.add(control.dataset.value); else state.logs.selected.delete(control.dataset.value);
    } else if (control.dataset.action === "logs-filter") {
      state.logs[control.dataset.filter] = control.value;
    } else return;
    const focusKey = control.dataset.focusKey;
    render();
    if (focusKey) root.querySelector(`[data-focus-key="${focusKey}"]`)?.focus();
  });

  global.renderPracticalLabs = render;
  render();
})(typeof window !== "undefined" ? window : globalThis);
