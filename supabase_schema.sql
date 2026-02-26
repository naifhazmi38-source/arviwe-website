-- ═══════════════════════════════════════════════════════════
--  ARVIWE - Supabase Database Schema
--  انسخ هذا الكود كاملاً في Supabase > SQL Editor وشغّله
-- ═══════════════════════════════════════════════════════════

-- ── 1. جدول طلبات التواصل ──
CREATE TABLE IF NOT EXISTS contacts (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT        NOT NULL,
  email      TEXT        NOT NULL,
  phone      TEXT,
  service    TEXT,
  message    TEXT,
  status     TEXT        NOT NULL DEFAULT 'new',  -- new | read | replied
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── 2. جدول المشاريع (Portfolio) ──
CREATE TABLE IF NOT EXISTS projects (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT        NOT NULL,
  description TEXT,
  icon        TEXT,
  category    TEXT,
  sort_order  INT         NOT NULL DEFAULT 0,
  is_active   BOOLEAN     NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── 3. جدول الخدمات ──
CREATE TABLE IF NOT EXISTS services (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT        NOT NULL,
  description TEXT,
  icon        TEXT,
  sort_order  INT         NOT NULL DEFAULT 0,
  is_active   BOOLEAN     NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ── 4. جدول إعدادات الموقع ──
CREATE TABLE IF NOT EXISTS site_settings (
  key        TEXT        PRIMARY KEY,
  value      TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- إدراج الإعدادات الافتراضية
INSERT INTO site_settings (key, value) VALUES
  ('projects_count', '50'),
  ('clients_count',  '30'),
  ('years_exp',      '3')
ON CONFLICT (key) DO NOTHING;

-- ═══════════════════════════════════════════════════════════
--  ROW LEVEL SECURITY (RLS)
-- ═══════════════════════════════════════════════════════════

-- تفعيل RLS على جميع الجداول
ALTER TABLE contacts     ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects     ENABLE ROW LEVEL SECURITY;
ALTER TABLE services     ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- ── contacts: الزوار يستطيعون إضافة فقط، المدير يرى كل شيء ──
CREATE POLICY "Anyone can insert contacts"
  ON contacts FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Authenticated can read contacts"
  ON contacts FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated can update contacts"
  ON contacts FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated can delete contacts"
  ON contacts FOR DELETE TO authenticated USING (true);

-- ── projects: الزوار يقرؤون، المدير يتحكم بالكل ──
CREATE POLICY "Anyone can read active projects"
  ON projects FOR SELECT TO anon USING (is_active = true);

CREATE POLICY "Authenticated can manage projects"
  ON projects FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ── services: الزوار يقرؤون، المدير يتحكم بالكل ──
CREATE POLICY "Anyone can read active services"
  ON services FOR SELECT TO anon USING (is_active = true);

CREATE POLICY "Authenticated can manage services"
  ON services FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ── site_settings: الجميع يقرأ، المدير يحدّث ──
CREATE POLICY "Anyone can read settings"
  ON site_settings FOR SELECT TO anon USING (true);

CREATE POLICY "Authenticated can manage settings"
  ON site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- ═══════════════════════════════════════════════════════════
--  بيانات تجريبية (اختياري - احذفها بعد الاختبار)
-- ═══════════════════════════════════════════════════════════

INSERT INTO projects (title, description, icon, sort_order) VALUES
  ('أتمتة LinkedIn',       'نشر تلقائي يومي بالـ AI',         '⚡', 1),
  ('بوت خدمة العملاء',    'ردود ذكية على مدار الساعة',        '🤖', 2),
  ('لوحة تحكم تحليلية',   'تقارير آنية للمبيعات',             '📊', 3),
  ('ربط أنظمة CRM',        'تزامن تلقائي للبيانات',            '🔗', 4),
  ('أتمتة التسويق',        'حملات إيميل آلية',                 '📣', 5),
  ('موقع تجاري',           'تصميم وبرمجة متكاملة',             '🌐', 6)
ON CONFLICT DO NOTHING;

INSERT INTO services (title, description, icon, sort_order) VALUES
  ('أتمتة الأعمال',          'بناء Workflows ذكية باستخدام n8n وMake لأتمتة مهامك اليومية وتوفير ساعات من العمل.', '🔄', 1),
  ('حلول الذكاء الاصطناعي', 'تطوير بوتات ذكية وأدوات مدعومة بالـ AI تساعدك على اتخاذ قرارات أفضل وأسرع.',       '🤖', 2),
  ('تحليل البيانات',         'جمع وتحليل بياناتك من جميع المصادر وتحويلها لتقارير وأفكار قابلة للتنفيذ.',         '📊', 3),
  ('تطوير المواقع',          'تصميم وبناء مواقع احترافية سريعة ومتجاوبة تعكس هوية علامتك التجارية.',               '📱', 4),
  ('أتمتة التسويق',          'أتمتة نشر المحتوى على منصات التواصل الاجتماعي وبناء حملات تسويقية آلية.',            '📣', 5),
  ('ربط الأنظمة',            'ربط جميع أدواتك وبرامجك مع بعض لتعمل بانسجام تام دون تدخل بشري.',                   '🔗', 6)
ON CONFLICT DO NOTHING;
