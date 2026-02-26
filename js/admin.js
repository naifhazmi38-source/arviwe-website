// ═══════════════════════════════════════════════
//  ARVIWE - Admin Panel JavaScript
// ═══════════════════════════════════════════════

// ── Auth Guard ──
(async () => {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) window.location.href = 'login.html';
})();

// ── Logout ──
async function handleLogout() {
  await supabase.auth.signOut();
  window.location.href = 'login.html';
}

// ════════════════════════════════
//  PAGE NAVIGATION
// ════════════════════════════════
const pages = ['dashboard', 'contacts', 'projects', 'services'];

function showPage(name) {
  pages.forEach(p => {
    document.getElementById('page-' + p).style.display = p === name ? '' : 'none';
    const nav = document.getElementById('nav-' + p);
    if (nav) nav.classList.toggle('active', p === name);
  });
  if (name === 'dashboard') loadDashboard();
  if (name === 'contacts')  loadContacts();
  if (name === 'projects')  loadProjects();
  if (name === 'services')  loadServices();
  return false;
}

// ════════════════════════════════
//  HELPERS
// ════════════════════════════════
function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('ar-SA', { year:'numeric', month:'short', day:'numeric' });
}

function badgeHtml(status) {
  const map = { new: ['badge-new','جديد'], read: ['badge-read','مقروء'], replied: ['badge-replied','تم الرد'] };
  const [cls, label] = map[status] || ['badge-new','جديد'];
  return `<span class="badge ${cls}">${label}</span>`;
}

function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3000);
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ════════════════════════════════
//  DASHBOARD
// ════════════════════════════════
async function loadDashboard() {
  const [contacts, projects, services] = await Promise.all([
    supabase.from('contacts').select('id, status', { count: 'exact' }),
    supabase.from('projects').select('id', { count: 'exact' }),
    supabase.from('services').select('id', { count: 'exact' }),
  ]);

  const total   = contacts.count || 0;
  const newCnt  = (contacts.data || []).filter(c => c.status === 'new').length;
  const projCnt = projects.count || 0;
  const svcCnt  = services.count || 0;

  document.getElementById('totalContacts').textContent = total;
  document.getElementById('newContacts').textContent   = newCnt;
  document.getElementById('totalProjects').textContent = projCnt;
  document.getElementById('totalServices').textContent = svcCnt;

  // Show badge in sidebar
  const badge = document.getElementById('newContactsBadge');
  if (newCnt > 0) { badge.textContent = newCnt; badge.style.display = 'inline'; }
  else badge.style.display = 'none';

  // Recent 5 contacts
  const { data: recent } = await supabase
    .from('contacts').select('*').order('created_at', { ascending: false }).limit(5);

  const tbody = document.getElementById('recentContactsTable');
  if (!recent || recent.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-state"><p>لا توجد طلبات بعد</p></td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map(c => `
    <tr>
      <td>${c.name}</td>
      <td>${c.service || '—'}</td>
      <td>${fmtDate(c.created_at)}</td>
      <td>${badgeHtml(c.status)}</td>
    </tr>
  `).join('');
}

// ════════════════════════════════
//  CONTACTS
// ════════════════════════════════
async function loadContacts() {
  const { data, count } = await supabase
    .from('contacts').select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  document.getElementById('contactsCount').textContent = count || 0;
  const tbody = document.getElementById('contactsTable');

  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div>💬</div><p>لا توجد طلبات بعد</p></div></td></tr>`;
    return;
  }

  tbody.innerHTML = data.map(c => `
    <tr>
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.phone || '—'}</td>
      <td>${c.service || '—'}</td>
      <td>${fmtDate(c.created_at)}</td>
      <td>${badgeHtml(c.status)}</td>
      <td>
        <div class="actions">
          <button class="btn-icon" title="عرض التفاصيل" onclick="viewContact('${c.id}')">👁️</button>
          <button class="btn-icon danger" title="حذف" onclick="deleteContact('${c.id}')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

async function viewContact(id) {
  const { data: c } = await supabase.from('contacts').select('*').eq('id', id).single();
  if (!c) return;

  // Mark as read
  if (c.status === 'new') {
    await supabase.from('contacts').update({ status: 'read' }).eq('id', id);
  }

  document.getElementById('contactDetail').innerHTML = `
    <p><strong>الاسم:</strong> ${c.name}</p>
    <p><strong>البريد:</strong> ${c.email}</p>
    <p><strong>الجوال:</strong> ${c.phone || '—'}</p>
    <p><strong>الخدمة:</strong> ${c.service || '—'}</p>
    <p><strong>الرسالة:</strong><br/>${c.message || '—'}</p>
    <p><strong>التاريخ:</strong> ${fmtDate(c.created_at)}</p>
    <p><strong>الحالة:</strong> ${badgeHtml(c.status)}</p>
  `;

  const btn = document.getElementById('markRepliedBtn');
  btn.onclick = async () => {
    await supabase.from('contacts').update({ status: 'replied' }).eq('id', id);
    closeModal('contactModal');
    loadContacts();
    showToast('تم تحديث الحالة إلى "تم الرد"');
  };

  document.getElementById('contactModal').classList.add('open');
  loadContacts(); // refresh to show updated status
}

async function deleteContact(id) {
  if (!confirm('هل تريد حذف هذا الطلب؟')) return;
  const { error } = await supabase.from('contacts').delete().eq('id', id);
  if (error) { showToast('حدث خطأ أثناء الحذف', 'error'); return; }
  showToast('تم حذف الطلب');
  loadContacts();
}

// ════════════════════════════════
//  PROJECTS
// ════════════════════════════════
async function loadProjects() {
  const { data, count } = await supabase
    .from('projects').select('*', { count: 'exact' }).order('sort_order');

  document.getElementById('projectsCount').textContent = count || 0;
  const tbody = document.getElementById('projectsTable');

  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div>🗂️</div><p>لا توجد مشاريع بعد. أضف مشروعاً جديداً!</p></div></td></tr>`;
    return;
  }

  tbody.innerHTML = data.map(p => `
    <tr>
      <td style="font-size:24px">${p.icon || '🌐'}</td>
      <td>${p.title}</td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p.description || '—'}</td>
      <td>${p.sort_order}</td>
      <td><span class="badge ${p.is_active ? 'badge-read' : 'badge-replied'}">${p.is_active ? 'نشط' : 'مخفي'}</span></td>
      <td>
        <div class="actions">
          <button class="btn-icon" title="تعديل" onclick="editProject(${JSON.stringify(p).replace(/"/g,'&quot;')})">✏️</button>
          <button class="btn-icon danger" title="حذف" onclick="deleteProject('${p.id}')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openProjectModal(data = null) {
  document.getElementById('projectModalTitle').textContent = data ? 'تعديل المشروع' : 'إضافة مشروع جديد';
  document.getElementById('projectId').value    = data?.id || '';
  document.getElementById('projectTitle').value = data?.title || '';
  document.getElementById('projectDesc').value  = data?.description || '';
  document.getElementById('projectIcon').value  = data?.icon || '';
  document.getElementById('projectOrder').value = data?.sort_order ?? 0;
  document.getElementById('projectActive').value = data ? String(data.is_active) : 'true';
  document.getElementById('projectModal').classList.add('open');
}

function editProject(data) { openProjectModal(data); }

async function saveProject() {
  const id    = document.getElementById('projectId').value;
  const title = document.getElementById('projectTitle').value.trim();
  if (!title) { showToast('العنوان مطلوب', 'error'); return; }

  const payload = {
    title,
    description: document.getElementById('projectDesc').value.trim() || null,
    icon:        document.getElementById('projectIcon').value.trim() || null,
    sort_order:  parseInt(document.getElementById('projectOrder').value) || 0,
    is_active:   document.getElementById('projectActive').value === 'true',
  };

  const { error } = id
    ? await supabase.from('projects').update(payload).eq('id', id)
    : await supabase.from('projects').insert([payload]);

  if (error) { showToast('حدث خطأ: ' + error.message, 'error'); return; }

  closeModal('projectModal');
  showToast(id ? 'تم تحديث المشروع' : 'تم إضافة المشروع');
  loadProjects();
}

async function deleteProject(id) {
  if (!confirm('هل تريد حذف هذا المشروع؟')) return;
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) { showToast('حدث خطأ أثناء الحذف', 'error'); return; }
  showToast('تم حذف المشروع');
  loadProjects();
}

// ════════════════════════════════
//  SERVICES
// ════════════════════════════════
async function loadServices() {
  const { data, count } = await supabase
    .from('services').select('*', { count: 'exact' }).order('sort_order');

  document.getElementById('servicesCount').textContent = count || 0;
  const tbody = document.getElementById('servicesTable');

  if (!data || data.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><div>⚙️</div><p>لا توجد خدمات بعد. أضف خدمة جديدة!</p></div></td></tr>`;
    return;
  }

  tbody.innerHTML = data.map(s => `
    <tr>
      <td style="font-size:24px">${s.icon || '⚙️'}</td>
      <td>${s.title}</td>
      <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${s.description || '—'}</td>
      <td>${s.sort_order}</td>
      <td><span class="badge ${s.is_active ? 'badge-read' : 'badge-replied'}">${s.is_active ? 'نشط' : 'مخفي'}</span></td>
      <td>
        <div class="actions">
          <button class="btn-icon" title="تعديل" onclick="editService(${JSON.stringify(s).replace(/"/g,'&quot;')})">✏️</button>
          <button class="btn-icon danger" title="حذف" onclick="deleteService('${s.id}')">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openServiceModal(data = null) {
  document.getElementById('serviceModalTitle').textContent = data ? 'تعديل الخدمة' : 'إضافة خدمة جديدة';
  document.getElementById('serviceId').value    = data?.id || '';
  document.getElementById('serviceTitle').value = data?.title || '';
  document.getElementById('serviceDesc').value  = data?.description || '';
  document.getElementById('serviceIcon').value  = data?.icon || '';
  document.getElementById('serviceOrder').value = data?.sort_order ?? 0;
  document.getElementById('serviceActive').value = data ? String(data.is_active) : 'true';
  document.getElementById('serviceModal').classList.add('open');
}

function editService(data) { openServiceModal(data); }

async function saveService() {
  const id    = document.getElementById('serviceId').value;
  const title = document.getElementById('serviceTitle').value.trim();
  if (!title) { showToast('العنوان مطلوب', 'error'); return; }

  const payload = {
    title,
    description: document.getElementById('serviceDesc').value.trim() || null,
    icon:        document.getElementById('serviceIcon').value.trim() || null,
    sort_order:  parseInt(document.getElementById('serviceOrder').value) || 0,
    is_active:   document.getElementById('serviceActive').value === 'true',
  };

  const { error } = id
    ? await supabase.from('services').update(payload).eq('id', id)
    : await supabase.from('services').insert([payload]);

  if (error) { showToast('حدث خطأ: ' + error.message, 'error'); return; }

  closeModal('serviceModal');
  showToast(id ? 'تم تحديث الخدمة' : 'تم إضافة الخدمة');
  loadServices();
}

async function deleteService(id) {
  if (!confirm('هل تريد حذف هذه الخدمة؟')) return;
  const { error } = await supabase.from('services').delete().eq('id', id);
  if (error) { showToast('حدث خطأ أثناء الحذف', 'error'); return; }
  showToast('تم حذف الخدمة');
  loadServices();
}

// ════════════════════════════════
//  EXPORT TO EXCEL
// ════════════════════════════════
async function exportContactsExcel() {
  showToast('جارٍ تجهيز الملف...');

  const { data, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data || data.length === 0) {
    showToast('لا توجد بيانات للتصدير', 'error');
    return;
  }

  const statusMap = { new: 'جديد', read: 'مقروء', replied: 'تم الرد' };

  const rows = data.map(c => ({
    'الاسم':              c.name,
    'البريد الإلكتروني': c.email,
    'الجوال':            c.phone || '',
    'الخدمة':            c.service || '',
    'الرسالة':           c.message || '',
    'الحالة':            statusMap[c.status] || c.status,
    'التاريخ':           new Date(c.created_at).toLocaleDateString('ar-SA'),
  }));

  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'طلبات التواصل');

  // تنسيق عرض الأعمدة
  ws['!cols'] = [
    { wch: 20 }, { wch: 28 }, { wch: 18 },
    { wch: 20 }, { wch: 40 }, { wch: 12 }, { wch: 16 },
  ];

  const date = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `ARVIWE-طلبات-${date}.xlsx`);
  showToast('✅ تم تصدير الملف بنجاح');
}

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

// ── Init ──
loadDashboard();

// ── Auto-refresh كل 30 ثانية ──
setInterval(() => {
  const activePage = pages.find(p =>
    document.getElementById('page-' + p)?.style.display !== 'none'
  );
  if (activePage === 'dashboard') loadDashboard();
  if (activePage === 'contacts')  loadContacts();
  if (activePage === 'projects')  loadProjects();
  if (activePage === 'services')  loadServices();
}, 30000);
