import { useState } from 'react';
import { Camera, PlusCircle, X } from 'lucide-react';
import type {
  CategoryId,
  ConditionId,
  Currency,
  Language,
  SellableItem,
  SellLegality,
} from '../types/game';
import { UI, t } from '../i18n/translations';
import { currencyToUah } from '../utils/currency';

interface CreateListingModalProps {
  lang: Language;
  currency: Currency;
  onClose: () => void;
  onCreate: (item: SellableItem) => void;
}

const DEFAULT_IMAGES: Record<Exclude<CategoryId, 'all'>, string> = {
  electronics: './images/items/iphone-15-pro-max.jpg',
  cars: './images/items/skoda-octavia-a7.jpg',
  real_estate: './images/items/comfort-2k.jpg',
  home: './images/items/espresso-machine.jpg',
  fashion: './images/items/jordan-sneakers.jpg',
  hobby: './images/items/acoustic-guitar.jpg',
  vintage: './images/items/vinyl-player.jpg',
};

const CATEGORIES: Exclude<CategoryId, 'all'>[] = [
  'electronics',
  'cars',
  'real_estate',
  'home',
  'fashion',
  'hobby',
  'vintage',
];

const CONDITIONS: ConditionId[] = ['like_new', 'good', 'fair', 'for_parts'];

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 480;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function CreateListingModal({
  lang,
  currency,
  onClose,
  onCreate,
}: CreateListingModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryId, 'all'>>('electronics');
  const [legality, setLegality] = useState<SellLegality>('legal_old');
  const [condition, setCondition] = useState<ConditionId>('good');
  const [costInput, setCostInput] = useState(currency === 'UAH' ? '5000' : '110');
  const [priceInput, setPriceInput] = useState(currency === 'UAH' ? '8500' : '190');
  const [location, setLocation] = useState(lang === 'uk' ? 'Київ, Центр' : 'Kyiv, Center');
  const [description, setDescription] = useState('');
  const [hiddenFlaw, setHiddenFlaw] = useState('');
  const [customImage, setCustomImage] = useState<string>('');

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setCustomImage(dataUrl);
    } catch {
      // ignore invalid image
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    const costRaw = Math.max(1, Number(costInput) || 1);
    const priceRaw = Math.max(1, Number(priceInput) || 1);
    const costUah = currencyToUah(costRaw, currency);
    const marketValueUah = currencyToUah(priceRaw, currency);

    const newItem: SellableItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: { uk: cleanTitle, en: cleanTitle },
      legality,
      category,
      condition,
      costUah,
      marketValueUah,
      image: customImage || DEFAULT_IMAGES[category],
      location: {
        uk: location.trim() || 'Київ',
        en: location.trim() || 'Kyiv',
      },
      description: description.trim()
        ? { uk: description.trim(), en: description.trim() }
        : undefined,
      hiddenFlaw:
        legality === 'gray_sketchy'
          ? {
              uk: hiddenFlaw.trim() || 'Прихований нюанс від продавця',
              en: hiddenFlaw.trim() || 'Hidden flaw from seller',
            }
          : undefined,
      isCustom: true,
    };

    onCreate(newItem);
  };

  return (
    <div className="absolute inset-0 z-40 bg-black/55 flex items-end sm:items-center justify-center p-2.5">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-h-[90%] overflow-y-auto rounded-2xl p-4 shadow-xl animate-pop-in space-y-3"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <h2 className="font-extrabold text-[15px] text-[#002f34] flex items-center gap-1.5">
            <PlusCircle className="w-4.5 h-4.5 text-teal-600" />
            <span>{lang === 'uk' ? 'Створити своє оголошення' : 'Create Your Listing'}</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Title */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 mb-1">
            {lang === 'uk' ? 'Назва товару *' : 'Item Title *'}
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              lang === 'uk'
                ? 'Напр.: iPhone 14 Pro або BMW E46'
                : 'e.g. iPhone 14 Pro or BMW E46'
            }
            className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[13px] outline-none focus:border-[#002f34] focus:bg-white"
          />
        </div>

        {/* Category & Condition */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              {lang === 'uk' ? 'Категорія' : 'Category'}
            </label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as Exclude<CategoryId, 'all'>)
              }
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-2 text-[12px] font-semibold outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t(UI.categories[c], lang)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              {lang === 'uk' ? 'Стан' : 'Condition'}
            </label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as ConditionId)}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-2 text-[12px] font-semibold outline-none"
            >
              {CONDITIONS.map((cond) => (
                <option key={cond} value={cond}>
                  {t(UI.conditions[cond], lang)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Legality / Type */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 mb-1">
            {lang === 'uk' ? 'Тип товару' : 'Listing Type'}
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'legal_new', uk: '🟢 Нове', en: '🟢 New' },
                { id: 'legal_old', uk: '🟡 Б/У', en: '🟡 Used' },
                { id: 'gray_sketchy', uk: '🔴 Сіре/Нюанс', en: '🔴 Sketchy' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLegality(opt.id)}
                className={`py-1.5 px-2 rounded-xl text-[11.5px] font-bold border cursor-pointer ${
                  legality === opt.id
                    ? 'bg-[#002f34] text-white border-[#002f34]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {opt[lang]}
              </button>
            ))}
          </div>
        </div>

        {legality === 'gray_sketchy' && (
          <div>
            <label className="block text-[11px] font-bold text-rose-700 mb-1">
              {lang === 'uk' ? 'Прихований нюанс / підвох' : 'Hidden flaw / catch'}
            </label>
            <input
              type="text"
              value={hiddenFlaw}
              onChange={(e) => setHiddenFlaw(e.target.value)}
              placeholder={
                lang === 'uk'
                  ? 'Напр.: скручений пробіг або неоригінальний екран'
                  : 'e.g. rolled back odometer or aftermarket screen'
              }
              className="w-full bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 text-[12.5px] outline-none"
            />
          </div>
        )}

        {/* Cost & Market Price */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              {lang === 'uk'
                ? `Собівартість (${currency === 'UAH' ? '₴' : '€'})`
                : `Your Cost (${currency === 'UAH' ? '₴' : '€'})`}
            </label>
            <input
              type="number"
              min={1}
              required
              value={costInput}
              onChange={(e) => setCostInput(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[13px] font-bold outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              {lang === 'uk'
                ? `Ринкова ціна (${currency === 'UAH' ? '₴' : '€'})`
                : `Target Price (${currency === 'UAH' ? '₴' : '€'})`}
            </label>
            <input
              type="number"
              min={1}
              required
              value={priceInput}
              onChange={(e) => setPriceInput(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[13px] font-bold outline-none"
            />
          </div>
        </div>

        {/* Location & Photo upload */}
        <div className="grid grid-cols-2 gap-2 items-end">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              {lang === 'uk' ? 'Місто / Район' : 'Location'}
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] outline-none"
            />
          </div>
          <label className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-teal-50 border border-teal-200 text-[#002f34] font-bold text-[12px] cursor-pointer hover:bg-teal-100">
            <Camera className="w-4 h-4 text-teal-700" />
            <span>
              {customImage
                ? lang === 'uk'
                  ? 'Фото додано ✓'
                  : 'Photo Added ✓'
                : lang === 'uk'
                ? 'Своє фото'
                : 'Upload Photo'}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Description */}
        <div>
          <label className="block text-[11px] font-bold text-slate-500 mb-1">
            {lang === 'uk' ? 'Опис товару' : 'Description'}
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={
              lang === 'uk'
                ? 'Опишіть комплектацію, плюси, причину продажу...'
                : 'Describe condition, accessories, reason for selling...'
            }
            className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-[12.5px] outline-none focus:border-[#002f34] focus:bg-white resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-[#002f34] text-white font-bold text-[13.5px] cursor-pointer hover:bg-[#004148]"
        >
          {lang === 'uk' ? 'Додати на мій склад' : 'Add to My Stash'}
        </button>
      </form>
    </div>
  );
}
