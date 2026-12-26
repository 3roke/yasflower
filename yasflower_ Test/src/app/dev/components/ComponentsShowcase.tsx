"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  Flower2,
  Heart,
  Phone,
  Search,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import {
  Badge,
  Button,
  Checkbox,
  Chip,
  ColorSwatchGroup,
  ConfirmModal,
  EmptyState,
  IconButton,
  Input,
  Modal,
  ProductCardSkeleton,
  QuantityStepper,
  RadioGroup,
  Select,
  Sheet,
  Skeleton,
  SystemStatePage,
  Textarea,
  ToastCard,
  useToast,
  type ColorSwatchOption,
  type SheetSide,
  type SystemStateVariant,
} from "@/components/ui";
import { businessConfig } from "@/config/business";

const ROSE_SWATCHES: ColorSwatchOption[] = [
  { id: "red", name: "قرمز", hex: "#B42318", available: true },
  { id: "pink", name: "صورتی", hex: "#E2558A", available: true },
  { id: "white", name: "سفید", hex: "#F5F2EE", available: true },
  { id: "cream", name: "کرم", hex: "#F2E2C4", available: true, note: "محدود" },
  { id: "peach", name: "هلویی", hex: "#F4B49F", available: true },
  { id: "yellow", name: "زرد", hex: "#E8A317", available: true },
  { id: "burgundy", name: "زرشکی", hex: "#7A1C37", available: false },
  { id: "coral", name: "مرجانی", hex: "#D9666A", available: true },
];

const SHIPPING_RADIO_OPTIONS = [
  {
    value: "pickup",
    label: businessConfig.delivery.methods.in_store_pickup.labelFa,
    description: "بوکان - بلوار کردستان، کوچه آریا ۳",
    meta: "رایگان",
  },
  {
    value: "courier",
    label: businessConfig.delivery.methods.bukan_courier.labelFa,
    description: businessConfig.delivery.methods.bukan_courier.estimateFa,
    meta: "۸۰٬۰۰۰ تومان",
  },
  {
    value: "tipax",
    label: businessConfig.delivery.methods.tipax_cod.labelFa,
    description: "پرداخت هزینه ارسال هنگام تحویل درب منزل",
    meta: "پس‌کرایه",
  },
];

export function ComponentsShowcase() {
  const { toast } = useToast();

  const [addLoading, setAddLoading] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [liked, setLiked] = useState(false);

  const [note, setNote] = useState("");
  const [city, setCity] = useState("bukan");
  const [agree, setAgree] = useState(true);
  const [shippingMethod, setShippingMethod] = useState("courier");
  const [selectedChips, setSelectedChips] = useState<string[]>(["birthday", "anniversary"]);
  const [selectedColor, setSelectedColor] = useState<string | null>("red");
  const [stemQty, setStemQty] = useState(5);
  const [limitedQty, setLimitedQty] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [errorPreview, setErrorPreview] = useState<SystemStateVariant>("404");
  const [sheetState, setSheetState] = useState<{ open: boolean; side: SheetSide }>({
    open: false,
    side: "bottom",
  });

  function triggerAddMorph() {
    if (addLoading || addSuccess) return;
    setAddLoading(true);
    setTimeout(() => {
      setAddLoading(false);
      setAddSuccess(true);
      toast({
        title: "به سبد خرید اضافه شد",
        description: "می‌توانید خرید را ادامه دهید یا سبد خرید را بررسی کنید.",
        tone: "success",
      });
      setTimeout(() => setAddSuccess(false), 1500);
    }, 650);
  }

  function toggleChip(id: string) {
    setSelectedChips((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <div className="min-h-dvh bg-bg text-text">
      {/* Top dev bar */}
      <header className="sticky top-0 z-30 bg-bg border-b border-border shadow-1">
        <div className="container-store h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-pill px-3 min-h-[44px] type-small text-text-2 hover:bg-rose-50 hover:text-rose-700 shrink-0"
            >
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>بازگشت</span>
            </Link>
            <h1 className="type-h3 text-text truncate">اجزای پایه UI</h1>
          </div>
          <Badge variant="leaf">فاز ۳ · فقط توسعه</Badge>
        </div>
      </header>

      <main className="pb-16">
        {/* Buttons & IconButtons */}
        <section className="bg-bg py-10 border-b border-border">
          <div className="container-store space-y-8">
            <div>
              <h2 className="type-h2 text-text mb-4">دکمه‌ها (Button)</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary" startIcon={<ShoppingBag />}>
                  {businessConfig.labels.addToCart}
                </Button>
                <Button
                  variant="secondary"
                  endIcon={<ChevronLeft />}
                  directionalIcon
                >
                  {businessConfig.labels.buildBouquet}
                </Button>
                <Button variant="soft">تکرار سفارش</Button>
                <Button variant="outline">انصراف</Button>
                <Button variant="ghost" endIcon={<ChevronLeft />} directionalIcon>
                  مشاهده همه
                </Button>
                <Button variant="danger" startIcon={<Trash2 />}>
                  حذف دسته‌گل
                </Button>
                <Button variant="primary" disabled>
                  ناموجود
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" variant="primary">کوچک (ادمین)</Button>
              <Button size="md" variant="primary">متوسط (۴۴px)</Button>
              <Button size="lg" variant="primary">بزرگ (۵۲px)</Button>
              <Button
                variant="primary"
                loading={addLoading}
                success={addSuccess}
                onClick={triggerAddMorph}
              >
                تست لودینگ و موفقیت
              </Button>
            </div>

            <div>
              <h3 className="type-h3 text-text mb-3">دکمه‌های آیکونی (IconButton)</h3>
              <div className="flex flex-wrap items-center gap-3">
                <IconButton
                  aria-label="افزودن به علاقه‌مندی"
                  variant="surface"
                  active={liked}
                  onClick={() => setLiked((v) => !v)}
                  icon={<Heart fill={liked ? "currentColor" : "none"} strokeWidth={1.75} />}
                />
                <IconButton
                  aria-label="جستجو"
                  variant="soft"
                  icon={<Search strokeWidth={1.75} />}
                />
                <IconButton
                  aria-label="حذف"
                  variant="ghost"
                  icon={<Trash2 strokeWidth={1.75} />}
                />
                <IconButton
                  aria-label="غیرفعال"
                  variant="surface"
                  disabled
                  icon={<ShoppingBag strokeWidth={1.75} />}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Badges & Swatches & Steppers */}
        <section className="bg-surface py-10 border-b border-border">
          <div className="container-store space-y-8">
            <div>
              <h2 className="type-h2 text-text mb-4">برچسب‌ها (Badge)</h2>
              <div className="flex flex-wrap gap-2">
                <Badge variant="discount">۱۴٪ تخفیف</Badge>
                <Badge variant="leaf">موجود</Badge>
                <Badge variant="leaf">خریدار محصول</Badge>
                <Badge variant="warning">موجودی محدود</Badge>
                <Badge variant="danger">ناموجود</Badge>
                <Badge variant="rose">جدید</Badge>
                <Badge variant="neutral">پس‌کرایه تیپاکس</Badge>
              </div>
            </div>

            <div>
              <h2 className="type-h2 text-text mb-2">انتخاب رنگ گل (ColorSwatchGroup)</h2>
              <p className="type-small text-text-2 mb-4">
                نمونه ۸ رنگ رز هلندی با نمایش همیشگی نام رنگ و حالت ناموجود خط‌خورده:
              </p>
              <ColorSwatchGroup
                label="رنگ انتخابی شما"
                options={ROSE_SWATCHES}
                value={selectedColor}
                onChange={setSelectedColor}
              />
            </div>

            <div>
              <h2 className="type-h2 text-text mb-4">شمارنده تعداد (QuantityStepper)</h2>
              <div className="flex flex-wrap items-start gap-8">
                <QuantityStepper
                  value={stemQty}
                  min={3}
                  max={10}
                  unitLabelFa="شاخه"
                  onChange={setStemQty}
                  aria-label="تعداد شاخه گل"
                />
                <QuantityStepper
                  value={limitedQty}
                  min={1}
                  max={4}
                  allowRemoveAtMin
                  unitLabelFa="عدد"
                  onChange={setLimitedQty}
                  onRemove={() =>
                    toast({
                      title: "حذف از سبد (آزمایشی)",
                      description: "دکمه سطل زباله در مقدار حداقل فعال شد.",
                      tone: "info",
                    })
                  }
                  aria-label="تعداد با امکان حذف"
                />
                <QuantityStepper
                  value={1}
                  min={1}
                  max={5}
                  disabled
                  size="sm"
                  onChange={() => {}}
                  aria-label="شمارنده غیرفعال"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Form Controls */}
        <section className="bg-bg py-10 border-b border-border">
          <div className="container-store space-y-8">
            <h2 className="type-h2 text-text">فرم‌ها و فیلدهای ورودی</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input
                label="شماره موبایل"
                placeholder="09xxxxxxxxx"
                dir="ltr"
                className="text-start font-latin"
                startIcon={<Phone />}
                hint="فقط برای ورود با کد یک‌بارمصرف استفاده می‌شود."
              />
              <Input
                label="کد تخفیف"
                optional
                placeholder="مثال: YAS10"
                error="این کد تخفیف معتبر نیست یا مهلت آن تمام شده است."
              />
              <Input
                label="نام گیرنده (غیرفعال)"
                defaultValue="غیرقابل ویرایش"
                disabled
              />
              <Select
                label="شهر مقصد"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                options={[
                  { value: "bukan", label: "بوکان (دریافت حضوری یا پیک)" },
                  { value: "tehran", label: "تهران (پست پیشتاز یا تیپاکس)" },
                  { value: "mahabad", label: "مهاباد (پست پیشتاز یا تیپاکس)" },
                  { value: "disabled", label: "شهر غیرفعال نمونه", disabled: true },
                ]}
              />
            </div>

            <div className="max-w-[680px]">
              <Textarea
                label="توضیحات سفارش"
                optional
                showCount
                maxLength={businessConfig.orders.orderNoteMaxLength}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="اگر نکته مهمی درباره سفارش یا تحویل دارید بنویسید..."
                hint="این بخش مربوط به متن کارت تبریک نیست؛ کارت‌ها متن آماده دارند."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="type-small font-bold text-text">انتخاب با چک‌باکس</p>
                <Checkbox
                  label="قوانین ثبت سفارش و تحویل گل تازه را مطالعه کرده‌ام"
                  description="امکان ثبت درخواست لغو تا ۱۰ دقیقه پس از ثبت سفارش (منوط به تأیید ادمین)."
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                />
                <Checkbox label="گزینه غیرفعال" disabled />
              </div>

              <RadioGroup
                label="روش دریافت سفارش"
                value={shippingMethod}
                onChange={setShippingMethod}
                options={SHIPPING_RADIO_OPTIONS}
              />
            </div>

            <div className="space-y-3">
              <p className="type-small font-bold text-text">چیپ‌های فیلتر (Chip)</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "birthday", label: "تولد" },
                  { id: "anniversary", label: "سالگرد" },
                  { id: "congrats", label: "تبریک" },
                  { id: "thanks", label: "تشکر" },
                ].map((chip) => (
                  <Chip
                    key={chip.id}
                    selected={selectedChips.includes(chip.id)}
                    onClick={() => toggleChip(chip.id)}
                  >
                    {chip.label}
                  </Chip>
                ))}
                <Chip removable selected onClick={() => toggleChip("birthday")}>
                  حذف فیلتر تولد
                </Chip>
                <Chip disabled>غیرفعال</Chip>
              </div>
            </div>
          </div>
        </section>

        {/* Overlays & Toasts */}
        <section className="bg-surface py-10 border-b border-border">
          <div className="container-store space-y-8">
            <div>
              <h2 className="type-h2 text-text mb-4">پنجره‌ها و کشوها (Modal / Sheet)</h2>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" onClick={() => setModalOpen(true)}>
                  باز کردن مودال
                </Button>
                <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                  مودال تأیید حذف
                </Button>
                <Button
                  variant="soft"
                  onClick={() => setSheetState({ open: true, side: "bottom" })}
                >
                  باتم‌شیت (موبایل)
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSheetState({ open: true, side: "start" })}
                >
                  کشوی راست (start)
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSheetState({ open: true, side: "end" })}
                >
                  کشوی چپ (end)
                </Button>
              </div>
            </div>

            <div>
              <h2 className="type-h2 text-text mb-4">اعلان‌ها (Toast)</h2>
              <div className="flex flex-wrap gap-2 mb-5">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    toast({
                      title: "ذخیره شد",
                      description: "تغییرات شما با موفقیت اعمال شد.",
                      tone: "success",
                    })
                  }
                >
                  نمایش موفق
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    toast({
                      title: "هشدار هزینه تیپاکس",
                      description: "هزینه ارسال هنگام تحویل دریافت می‌شود.",
                      tone: "warning",
                    })
                  }
                >
                  نمایش هشدار
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() =>
                    toast({
                      title: "خطا در ثبت",
                      description: "کارت تبریک به‌تنهایی قابل سفارش نیست.",
                      tone: "danger",
                    })
                  }
                >
                  نمایش خطا
                </Button>
                <Button
                  size="sm"
                  variant="soft"
                  onClick={() =>
                    toast({
                      title: "اعلان ماندگار",
                      description: "تا زمانی که خودتان نبندید باقی می‌ماند.",
                      tone: "info",
                      durationMs: 0,
                    })
                  }
                >
                  اعلان ماندگار
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <ToastCard tone="info" title="اطلاع‌رسانی" description="نمونه اعلان ثابت در صفحه" />
                <ToastCard tone="success" title="اضافه شد" description="رز هلندی قرمز به دسته‌گل اضافه شد." />
                <ToastCard tone="warning" title="موجودی محدود" description="تنها ۳ شاخه باقی مانده است." />
                <ToastCard tone="danger" title="ناموجود" description="این رنگ فعلاً در دسترس نیست." />
              </div>
            </div>
          </div>
        </section>

        {/* Skeleton & EmptyState */}
        <section className="bg-bg py-10 border-b border-border">
          <div className="container-store grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-4">
              <h2 className="type-h2 text-text">اسکلتون بارگذاری (Skeleton)</h2>
              <div className="grid grid-cols-2 gap-3 max-w-[440px]">
                <ProductCardSkeleton />
                <div className="space-y-3 pt-2">
                  <Skeleton variant="arch" />
                  <Skeleton variant="text" className="w-3/4 mx-auto" />
                </div>
              </div>
            </div>

            <div>
              <h2 className="type-h2 text-text mb-4">حالت خالی (EmptyState)</h2>
              <div className="rounded-card border border-border bg-surface">
                <EmptyState
                  icon={<Flower2 strokeWidth={1.75} />}
                  title="سبد خرید شما فعلاً خالی است"
                  description="می‌توانید یکی از دسته‌گل‌های آماده را انتخاب کنید یا دسته‌گل اختصاصی خودتان را بسازید."
                  action={
                    <Button variant="secondary" onClick={() => setModalOpen(true)}>
                      {businessConfig.labels.buildBouquet}
                    </Button>
                  }
                />
              </div>
            </div>
          </div>
        </section>

        {/* Bespoke Error & System State Pages */}
        <section className="bg-surface py-12">
          <div className="container-store space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="type-h2 text-text">صفحات خطا و وضعیت سیستم</h2>
                <p className="type-small text-text-2 mt-1">
                  طراحی اختصاصی با قاب امضای برند و تصویرسازی گیاهی ظریف (بدون گرادیان):
                </p>
              </div>
              <Link href="/test-404" className="shrink-0">
                <Button variant="outline" size="sm" endIcon={<ChevronLeft />} directionalIcon>
                  باز کردن صفحه واقعی ۴۰۴
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "404", label: "۴۰۴ · پیدا نشد" },
                  { id: "500", label: "۵۰۰ · خطای فنی" },
                  { id: "403", label: "۴۰۳ · عدم دسترسی" },
                  { id: "offline", label: "آفلاین · قطع اینترنت" },
                ] as const
              ).map((tab) => (
                <Chip
                  key={tab.id}
                  selected={errorPreview === tab.id}
                  onClick={() => setErrorPreview(tab.id)}
                >
                  {tab.label}
                </Chip>
              ))}
            </div>

            <SystemStatePage
              variant={errorPreview}
              embedded
              onRetry={() =>
                toast({
                  title: "در حال تلاش دوباره...",
                  description: "این اکشن در نسخه واقعی صفحه را بازخوانی می‌کند.",
                  tone: "info",
                })
              }
            />
          </div>
        </section>
      </main>

      {/* Live overlays */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="نمونه مودال بومی"
        description="با کلید Esc یا کلیک بیرون از کادر بسته می‌شود."
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              بستن
            </Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              تأیید
            </Button>
          </>
        }
      >
        <p className="type-body text-text-2">
          این پنجره با عنصر استاندارد HTML <bdi dir="ltr" className="font-latin">&lt;dialog&gt;</bdi>{" "}
          پیاده‌سازی شده و بدون قفل‌کردن اسکرول <bdi dir="ltr" className="font-latin">body</bdi>{" "}
          از اسکرول صفحه زیرین جلوگیری می‌کند.
        </p>
      </Modal>

      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          toast({ title: "بازنشانی انجام شد (آزمایشی)", tone: "success" });
        }}
        title="دسته‌گل اختصاصی پاک شود؟"
        description="با تأیید این مورد، گل‌ها و بسته‌بندی انتخاب‌شده در دسته‌گل فعلی حذف می‌شوند."
        confirmLabel="بله، حذف شود"
        cancelLabel="نگه داشتن"
        destructive
      />

      <Sheet
        open={sheetState.open}
        side={sheetState.side}
        onClose={() => setSheetState((prev) => ({ ...prev, open: false }))}
        title={
          sheetState.side === "bottom"
            ? "باتم‌شیت قابل کشیدن"
            : sheetState.side === "start"
              ? "کشوی راست (منو)"
              : "کشوی چپ (فیلترها)"
        }
        footer={
          <Button fullWidth onClick={() => setSheetState((prev) => ({ ...prev, open: false }))}>
            اعمال و بستن
          </Button>
        }
      >
        <p className="type-body text-text-2">
          در حالت باتم‌شیت موبایل می‌توانید دستگیره بالای کادر را به پایین بکشید تا بسته شود.
        </p>
      </Sheet>
    </div>
  );
}
