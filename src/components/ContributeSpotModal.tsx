import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import {
  SAFETY_CRITERIA,
  SPOT_CATEGORIES,
  type ShadeSpot,
  type SpotCategory,
} from '../content/shadeSpots'
import { compressImageToDataUrl } from '../lib/imageUpload'
import { CrossIcon, LeafIcon } from './icons'

interface ContributeSpotModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (spot: ShadeSpot) => void
}

interface FormErrors {
  category?: string
  safety?: string
  name?: string
  participants?: string
  address?: string
  coordinates?: string
  photos?: string
}

function formatNowVi(): string {
  const now = new Date()
  const hh = String(now.getHours()).padStart(2, '0')
  const mm = String(now.getMinutes()).padStart(2, '0')
  const dd = String(now.getDate()).padStart(2, '0')
  const mo = String(now.getMonth() + 1).padStart(2, '0')
  const yyyy = now.getFullYear()
  return `${hh}:${mm} · ${dd}/${mo}/${yyyy}`
}

export function ContributeSpotModal({ isOpen, onClose, onSubmit }: ContributeSpotModalProps) {
  const [category, setCategory] = useState<SpotCategory | null>(null)
  const [safetyChecks, setSafetyChecks] = useState<boolean[]>(() => SAFETY_CRITERIA.map(() => false))
  const [name, setName] = useState('')
  const [participantsText, setParticipantsText] = useState('')
  const [address, setAddress] = useState('')
  const [latText, setLatText] = useState('')
  const [lngText, setLngText] = useState('')
  const [photos, setPhotos] = useState<string[]>([])
  const [isCompressing, setIsCompressing] = useState(false)
  const [geoMessage, setGeoMessage] = useState<string | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (!isOpen) return
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  function handleLatChange(value: string) {
    const pairMatch = value.match(/^\s*(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)\s*$/)
    if (pairMatch) {
      setLatText(pairMatch[1])
      setLngText(pairMatch[2])
      setErrors((prev) => ({ ...prev, coordinates: undefined }))
      return
    }
    setLatText(value)
    setErrors((prev) => ({ ...prev, coordinates: undefined }))
  }

  function handleGetLocation() {
    setGeoMessage(null)
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoMessage('Trình duyệt không hỗ trợ lấy vị trí hiện tại. Bạn hãy nhập tọa độ thủ công.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatText(pos.coords.latitude.toFixed(6))
        setLngText(pos.coords.longitude.toFixed(6))
        setErrors((prev) => ({ ...prev, coordinates: undefined }))
      },
      () => {
        setGeoMessage('Không thể lấy vị trí (bạn đã từ chối quyền hoặc thiết bị chưa bật GPS).')
      },
      { enableHighAccuracy: true, timeout: 8000 },
    )
  }

  function resetForm() {
    setCategory(null)
    setSafetyChecks(SAFETY_CRITERIA.map(() => false))
    setName('')
    setParticipantsText('')
    setAddress('')
    setLatText('')
    setLngText('')
    setPhotos([])
    setGeoMessage(null)
    setErrors({})
  }

  async function handlePhotoChange(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return
    setIsCompressing(true)
    try {
      const compressed = await Promise.all(Array.from(files).map(compressImageToDataUrl))
      setPhotos((prev) => [...prev, ...compressed])
      setErrors((prev) => ({ ...prev, photos: undefined }))
    } catch {
      setErrors((prev) => ({
        ...prev,
        photos: 'Không thể đọc một số tệp ảnh. Vui lòng chọn tệp ảnh hợp lệ.',
      }))
    } finally {
      setIsCompressing(false)
      e.target.value = ''
    }
  }

  function handleRemovePhoto(index: number) {
    setPhotos((prev) => prev.filter((_, i) => i !== index))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const nextErrors: FormErrors = {}

    if (!category) {
      nextErrors.category = 'Vui lòng chọn loại điểm dừng chân.'
    }

    if (!safetyChecks.every(Boolean)) {
      nextErrors.safety = 'Vui lòng xác nhận đủ cả 3 tiêu chí an toàn bắt buộc.'
    }

    const trimmedName = name.trim()
    if (!trimmedName) {
      nextErrors.name = 'Vui lòng nhập tên điểm dừng.'
    }

    const participants = participantsText
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
    if (participants.length === 0) {
      nextErrors.participants = 'Vui lòng nhập tên ít nhất 1 thành viên tham gia.'
    }

    const trimmedAddress = address.trim()
    if (!trimmedAddress) {
      nextErrors.address = 'Vui lòng nhập địa chỉ điểm dừng.'
    }

    const lat = Number(latText.trim())
    const lng = Number(lngText.trim())
    if (
      !latText.trim() ||
      !lngText.trim() ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      nextErrors.coordinates = 'Vui lòng nhập tọa độ hợp lệ (-90 ≤ Vĩ độ ≤ 90, -180 ≤ Kinh độ ≤ 180).'
    }

    if (photos.length < 2) {
      nextErrors.photos = 'Vui lòng tải lên tối thiểu 2 ảnh thực tế của điểm dừng.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const catInfo = SPOT_CATEGORIES.find((c) => c.id === category)!
    const newSpot: ShadeSpot = {
      id: `community-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      address: trimmedAddress,
      coordinates: { lat, lng },
      status: 'Đã dựng',
      category: category!,
      verificationStatus: 'community',
      builtAt: formatNowVi(),
      participants,
      amenities: [],
      description: `${catInfo.label} do cộng đồng đóng góp tại ${trimmedAddress}.`,
      photos,
      safetyCommitments: [...SAFETY_CRITERIA],
    }

    onSubmit(newSpot)
    resetForm()
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contribute-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-bark/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] max-h-[92vh] overflow-y-auto rounded-[28px] bg-white p-5 sm:p-7 shadow-[0_24px_60px_rgba(74,52,38,0.28)] space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-leaf-soft text-leaf px-3 py-1 text-xs font-extrabold">
              <LeafIcon className="w-3.5 h-3.5" />
              <span>+5 lá khi đóng góp thành công</span>
            </span>
            <h2 id="contribute-modal-title" className="text-xl md:text-2xl font-extrabold text-bark">
              Đóng góp điểm nghỉ chân mới
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng biểu mẫu"
            className="w-10 h-10 rounded-full bg-[#FFF1E6] text-bark flex items-center justify-center hover:bg-bark hover:text-white transition-colors shrink-0"
          >
            <CrossIcon className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Mục 1: Loại điểm dừng chân */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm md:text-base font-extrabold text-bark">
              1. Chọn loại điểm dừng chân <span className="text-red-600">*</span>
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SPOT_CATEGORIES.map((cat) => {
                const selected = category === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setCategory(cat.id)
                      setErrors((prev) => ({ ...prev, category: undefined }))
                    }}
                    className={`text-left rounded-2xl border-2 p-3.5 transition ${
                      selected
                        ? 'border-leaf bg-leaf-soft/70 shadow-sm'
                        : 'border-bark/15 bg-[#FFF8EC]/70 hover:border-leaf/50'
                    }`}
                  >
                    <p className="text-sm font-extrabold text-bark">{cat.label}</p>
                    <p className="mt-1 text-xs text-ink/85">{cat.examples}</p>
                  </button>
                )
              })}
            </div>
            {errors.category && (
              <p className="text-xs font-semibold text-red-600">{errors.category}</p>
            )}
          </fieldset>

          {/* Mục 2: Cam kết 3 tiêu chí an toàn */}
          <fieldset className="space-y-2.5 rounded-2xl bg-[#FFF8EC] p-4 border border-bark/10">
            <legend className="text-sm md:text-base font-extrabold text-bark px-1">
              2. Cam kết 3 tiêu chí an toàn bắt buộc <span className="text-red-600">*</span>
            </legend>
            <div className="space-y-2.5">
              {SAFETY_CRITERIA.map((criterion, idx) => (
                <label
                  key={criterion}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-ink cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={safetyChecks[idx]}
                    onChange={(e) => {
                      const next = [...safetyChecks]
                      next[idx] = e.target.checked
                      setSafetyChecks(next)
                      if (next.every(Boolean)) {
                        setErrors((prev) => ({ ...prev, safety: undefined }))
                      }
                    }}
                    className="mt-0.5 w-4 h-4 accent-leaf rounded shrink-0"
                  />
                  <span className="leading-snug">{criterion}</span>
                </label>
              ))}
            </div>
            {errors.safety && <p className="text-xs font-semibold text-red-600">{errors.safety}</p>}
          </fieldset>

          {/* Mục 3: Thông tin cá nhân & điểm dừng */}
          <div className="space-y-4">
            <h3 className="text-sm md:text-base font-extrabold text-bark">
              3. Thông tin cá nhân &amp; điểm dừng
            </h3>

            <div className="space-y-1">
              <label htmlFor="spot-name" className="block text-xs sm:text-sm font-bold text-bark">
                Tên điểm dừng <span className="text-red-600">*</span>
              </label>
              <input
                id="spot-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  setErrors((prev) => ({ ...prev, name: undefined }))
                }}
                placeholder='Vd: "Gốc cây xà cừ ngõ 12 Đào Tấn" hoặc "Hiên quán cà phê Nắng Nhỏ"'
                className="w-full rounded-xl border border-bark/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-leaf"
              />
              {errors.name && <p className="text-xs font-semibold text-red-600">{errors.name}</p>}
            </div>

            <div className="space-y-1">
              <label
                htmlFor="spot-participants"
                className="block text-xs sm:text-sm font-bold text-bark"
              >
                Tên các thành viên tham gia <span className="text-red-600">*</span>
              </label>
              <textarea
                id="spot-participants"
                rows={2}
                value={participantsText}
                onChange={(e) => {
                  setParticipantsText(e.target.value)
                  setErrors((prev) => ({ ...prev, participants: undefined }))
                }}
                placeholder="Nhập tên các thành viên, cách nhau bởi dấu phẩy hoặc xuống dòng"
                className="w-full rounded-xl border border-bark/20 bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-leaf"
              />
              {errors.participants && (
                <p className="text-xs font-semibold text-red-600">{errors.participants}</p>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="spot-address" className="block text-xs sm:text-sm font-bold text-bark">
                Địa chỉ <span className="text-red-600">*</span>
              </label>
              <input
                id="spot-address"
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value)
                  setErrors((prev) => ({ ...prev, address: undefined }))
                }}
                placeholder="Số nhà, tên đường/ngõ, phường, quận..."
                className="w-full rounded-xl border border-bark/20 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-leaf"
              />
              {errors.address && (
                <p className="text-xs font-semibold text-red-600">{errors.address}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-bark">
                  Tọa độ <span className="text-red-600">*</span>
                </span>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  className="rounded-full bg-leaf-soft text-leaf px-3 py-1 text-xs font-extrabold hover:brightness-95 transition"
                >
                  Lấy vị trí hiện tại
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="spot-lat" className="block text-[11px] font-semibold text-ink/80 mb-1">
                    Vĩ độ (Latitude)
                  </label>
                  <input
                    id="spot-lat"
                    type="text"
                    inputMode="decimal"
                    value={latText}
                    onChange={(e) => handleLatChange(e.target.value)}
                    placeholder="21.0406"
                    className="w-full rounded-xl border border-bark/20 bg-white px-3 py-2 text-sm text-ink focus:outline-none focus:border-leaf"
                  />
                </div>
                <div>
                  <label htmlFor="spot-lng" className="block text-[11px] font-semibold text-ink/80 mb-1">
                    Kinh độ (Longitude)
                  </label>
                  <input
                    id="spot-lng"
                    type="text"
                    inputMode="decimal"
                    value={lngText}
                    onChange={(e) => {
                      setLngText(e.target.value)
                      setErrors((prev) => ({ ...prev, coordinates: undefined }))
                    }}
                    placeholder="105.8408"
                    className="w-full rounded-xl border border-bark/20 bg-white px-3 py-2 text-sm text-ink focus:outline-none focus:border-leaf"
                  />
                </div>
              </div>
              <p className="text-[11px] text-ink/75">
                Mẹo: Bạn có thể dán nhanh dạng &quot;21.0406, 105.8408&quot; vào ô Vĩ độ.
              </p>
              {geoMessage && <p className="text-xs font-semibold text-amber-700">{geoMessage}</p>}
              {errors.coordinates && (
                <p className="text-xs font-semibold text-red-600">{errors.coordinates}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="spot-photos" className="text-xs sm:text-sm font-bold text-bark">
                  Ảnh thực tế <span className="text-red-600">*</span>
                </label>
                <span className="text-xs font-bold text-leaf">
                  Đã chọn {photos.length}/2 ảnh tối thiểu
                </span>
              </div>
              <input
                id="spot-photos"
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoChange}
                className="block w-full text-xs text-ink file:mr-3 file:rounded-full file:border-0 file:bg-[#FFF1E6] file:px-4 file:py-2 file:text-xs file:font-bold file:text-bark hover:file:bg-[#FFE0CC]"
              />
              {isCompressing && (
                <p className="text-xs font-semibold text-ink/80">Đang xử lý ảnh...</p>
              )}
              {photos.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 pt-1">
                  {photos.map((src, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-square rounded-xl overflow-hidden border border-bark/15 bg-[#FFF8EC]"
                    >
                      <img
                        src={src}
                        alt={`Ảnh thực tế ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        aria-label={`Xóa ảnh ${idx + 1}`}
                        className="absolute top-1 right-1 w-6 h-6 rounded-full bg-bark/80 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                      >
                        <CrossIcon className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {errors.photos && (
                <p className="text-xs font-semibold text-red-600">{errors.photos}</p>
              )}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={isCompressing}
              className="flex-1 min-h-[46px] px-6 rounded-full bg-leaf text-white font-extrabold text-sm md:text-base shadow-[0_4px_0_#1B4D1F] hover:brightness-105 disabled:opacity-60 transition"
            >
              Gửi đóng góp (+5 lá)
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[46px] px-5 rounded-full bg-[#FFF1E6] text-bark font-bold text-sm hover:bg-[#FFE0CC] transition"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  )
}
