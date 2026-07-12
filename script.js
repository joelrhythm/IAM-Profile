(function(){
  // Mobile menu
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if(hamburger && mobileMenu){
    hamburger.addEventListener('click', ()=> mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=> mobileMenu.classList.remove('open')));
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Experience accordion (experience.html)
  document.querySelectorAll('[data-exp]').forEach(item=>{
    const head = item.querySelector('.exp-head');
    const toggle = item.querySelector('.exp-toggle');
    head.addEventListener('click', ()=>{
      const isOpen = item.classList.toggle('open');
      toggle.textContent = isOpen ? 'Collapse −' : 'Expand +';
    });
  });

  // Journey pipeline (journey.html)
  const pipelineEl = document.getElementById('pipeline');
  const detailsEl = document.getElementById('pipeDetails');
  if(pipelineEl && detailsEl){
    const stages = [
      { label:'Support', body:'Frontline IT support at Offbeat Strings — hardware, software, and direct customer interaction. This is where communication, ownership and patience were built before any technical depth.', tags:['User support','Customer communication','Patience'] },
      { label:'Operations', body:'Responsibilities expanded into operational IT: onboarding, offboarding, password management, and Property Management System administration.', tags:['Onboarding','Offboarding','PMS administration'] },
      { label:'Administration', body:'Took ownership of Windows administration, software deployment, and business systems — the shift from "fixing" to "administering."', tags:['Windows administration','Software deployment','Asset management'] },
      { label:'Infrastructure', body:'Moved into enterprise infrastructure at Wipro, supporting Microsoft technologies and business-critical environments at scale.', tags:['Enterprise IT','Microsoft ecosystem','Cross-functional support'] },
      { label:'Identity', body:'Focused into Identity & Access Management — Entra ID, Active Directory, provisioning, deprovisioning, and access governance.', tags:['Entra ID','Active Directory','Access governance'] },
      { label:'Endpoint', body:'Extended into endpoint administration — Intune, Autopilot, compliance policy, and application deployment across the device fleet.', tags:['Intune','Autopilot','Compliance policy'] },
      { label:'Security', body:'Current focus: endpoint security, security exception processing, suspicious sign-in investigation, and incident response support — enterprise security engineering.', tags:['Security exceptions','Sign-in investigation','Incident response'] }
    ];
    stages.forEach((s, i)=>{
      const stage = document.createElement('div');
      stage.className = 'pipe-stage';
      stage.dataset.index = i;
      stage.innerHTML = `<span class="idx">STAGE 0${i+1}</span><div class="label">${s.label}</div><span class="arrow">→</span>`;
      pipelineEl.appendChild(stage);

      const detail = document.createElement('div');
      detail.className = 'pipe-detail';
      detail.dataset.index = i;
      detail.innerHTML = `<h4>${s.label}</h4><p>${s.body}</p><div class="tag-list">${s.tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div>`;
      detailsEl.appendChild(detail);
    });
    function selectStage(i){
      document.querySelectorAll('.pipe-stage').forEach(el=>el.classList.toggle('active', +el.dataset.index === i));
      document.querySelectorAll('.pipe-detail').forEach(el=>el.classList.toggle('show', +el.dataset.index === i));
    }
    pipelineEl.querySelectorAll('.pipe-stage').forEach(el=>{
      el.addEventListener('click', ()=> selectStage(+el.dataset.index));
    });
    selectStage(6); // default to current stage: Security
  }

  // Incident library (incidents.html)
  const listEl = document.getElementById('incidentList');
  if(listEl){
    const incidents = [
      { id:'INC-2041', title:'Autopilot Enrollment Failure', sev:'P2',
        symptoms:'New devices stalled at the Enrollment Status Page with a generic "couldn\'t be configured" message.',
        investigation:'Confirmed device serial numbers against the Autopilot device list and cross-checked assigned deployment profile and group membership timing.',
        root_cause:'Devices were added to the Autopilot group after initial sync, so the profile hadn\'t applied before first boot.',
        resolution:'Re-synced the Autopilot service, reassigned the profile, and added a wait step to the device intake checklist before shipping.',
        impact:'Delayed provisioning for a small batch of new-hire devices; no data or access exposure.',
        lessons:'Group membership timing matters as much as group membership itself — added a pre-ship verification step.' },
      { id:'INC-2058', title:'License Assignment Issue', sev:'P3',
        symptoms:'Users reported missing access to Teams and SharePoint immediately after account creation.',
        investigation:'Reviewed license assignment method and group-based licensing rules against the affected accounts.',
        root_cause:'Group-based license assignment was pending processing, and no direct license had been assigned as a fallback during the transition period.',
        resolution:'Manually assigned interim licenses and documented expected processing time for group-based licensing in the onboarding runbook.',
        impact:'Short delay in collaboration tool access for new starters on their first day.',
        lessons:'Group-based licensing needs a documented SLA so onboarding teams can set expectations correctly.' },
      { id:'INC-2077', title:'VPN Authentication Failure', sev:'P2',
        symptoms:'A cluster of users could not authenticate to VPN despite correct credentials.',
        investigation:'Checked certificate validity, NPS/RADIUS logs, and correlated failure timestamps against a recent certificate rotation.',
        root_cause:'A renewed authentication certificate hadn\'t been distributed to all VPN gateway nodes before the old certificate expired.',
        resolution:'Pushed the renewed certificate to all remaining nodes and validated authentication across a test group before wider communication.',
        impact:'Temporary loss of remote access for affected users during business hours.',
        lessons:'Certificate renewal now tracked against an expiry calendar with node-by-node rollout confirmation.' },
      { id:'INC-2093', title:'Microsoft Entra Sync Issue', sev:'P2',
        symptoms:'New Active Directory accounts were not appearing in Microsoft Entra ID after the expected sync window.',
        investigation:'Reviewed Entra Connect Health status, sync cycle logs, and object filtering rules for the affected OU.',
        root_cause:'An OU-scoping filter change had excluded a newly created organizational unit from the sync scope.',
        resolution:'Updated the sync scope to include the new OU and triggered a manual delta sync to catch up pending objects.',
        impact:'Delayed access provisioning for accounts created in the affected OU.',
        lessons:'Any OU-scoping change now requires a checklist review against active sync filters before deployment.' }
    ];
    incidents.forEach(inc=>{
      const el = document.createElement('div');
      el.className = 'incident';
      el.innerHTML = `
        <div class="incident-head">
          <span class="incident-id">${inc.id}</span>
          <span class="incident-title">${inc.title}</span>
          <span class="sev ${inc.sev==='P2'?'p2':'p3'}">${inc.sev}</span>
        </div>
        <div class="incident-body"><div class="incident-grid">
          <div class="incident-field"><span class="k">Symptoms</span><span class="v">${inc.symptoms}</span></div>
          <div class="incident-field"><span class="k">Investigation</span><span class="v">${inc.investigation}</span></div>
          <div class="incident-field"><span class="k">Root cause</span><span class="v">${inc.root_cause}</span></div>
          <div class="incident-field"><span class="k">Resolution</span><span class="v">${inc.resolution}</span></div>
          <div class="incident-field"><span class="k">Business impact</span><span class="v">${inc.impact}</span></div>
          <div class="incident-field full"><span class="k">Lessons learned</span><span class="v">${inc.lessons}</span></div>
        </div></div>`;
      listEl.appendChild(el);
      el.querySelector('.incident-head').addEventListener('click', ()=> el.classList.toggle('open'));
    });
  }
})();
