import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, MotionValue } from 'framer-motion';

import gallery1Elena from '../assets/gallery/gallery_1_elena.png';
import gallery2Leo from '../assets/gallery/gallery_2_leo.png';
import gallery3Maya from '../assets/gallery/gallery_3_maya.png';
import gallery4Marcus from '../assets/gallery/gallery_4_marcus.png';
import gallery5Dante from '../assets/gallery/gallery_5_dante.png';
import gallery6Sora from '../assets/gallery/gallery_6_sora.png';
import gallery7Tariq from '../assets/gallery/gallery_7_tariq.png';
import gallery8Kai from '../assets/gallery/gallery_8_kai.png';
import gallery9Amara from '../assets/gallery/gallery_9_amara.png';

import elenaV1 from '../assets/variants/elena_v1.png';
import elenaV2 from '../assets/variants/elena_v2.png';
import elenaV3 from '../assets/variants/elena_v3.png';
import elenaV4 from '../assets/variants/elena_v4.png';
import leoV1 from '../assets/variants/leo_v1.png';
import leoV2 from '../assets/variants/leo_v2.png';
import leoV3 from '../assets/variants/leo_v3.png';
import mayaV1 from '../assets/variants/maya_v1.png';
import mayaV2 from '../assets/variants/maya_v2.png';
import marcusV1 from '../assets/variants/marcus_v1.png';
import marcusV2 from '../assets/variants/marcus_v2.png';
import soraV1 from '../assets/variants/sora_v1.png';

import prop01 from '../assets/props/prop_01.png';
import prop02 from '../assets/props/prop_02.png';
import prop03 from '../assets/props/prop_03.png';
import prop04 from '../assets/props/prop_04.png';
import prop05 from '../assets/props/prop_05.png';
import prop06 from '../assets/props/prop_06.png';
import prop07 from '../assets/props/prop_07.png';
import prop08 from '../assets/props/prop_08.png';
import prop09 from '../assets/props/prop_09.png';
import prop10 from '../assets/props/prop_10.png';
import prop11 from '../assets/props/prop_11.png';
import prop12 from '../assets/props/prop_12.png';
import prop13 from '../assets/props/prop_13.png';
import prop14 from '../assets/props/prop_14.png';
import prop15 from '../assets/props/prop_15.png';
import prop16 from '../assets/props/prop_16.png';
import prop17 from '../assets/props/prop_17.png';
import prop18 from '../assets/props/prop_18.png';
import prop19 from '../assets/props/prop_19.png';
import prop20 from '../assets/props/prop_20.png';
import prop21 from '../assets/props/prop_21.png';
import prop22 from '../assets/props/prop_22.png';
import prop23 from '../assets/props/prop_23.png';
import prop24 from '../assets/props/prop_24.png';
import prop25 from '../assets/props/prop_25.png';

export type GalleryCategory = 'All' | 'Characters' | 'Props';

export interface GalleryItem {
  id: string;
  src: string;
  name: string;
  role: string;
  category: 'Characters' | 'Props';
  frameColor: string;
  variants?: string[];
}

export const CHARACTER_ITEMS: GalleryItem[] = [
  {
    id: 'img-42',
    src: gallery1Elena,
    name: 'Elena',
    role: 'Product Lead',
    category: 'Characters',
    frameColor: '#E0A52D',
    variants: [elenaV1, elenaV2, elenaV3, elenaV4, gallery1Elena],
  },
  {
    id: 'img-21',
    src: gallery2Leo,
    name: 'Leo',
    role: 'Staff Engineer',
    category: 'Characters',
    frameColor: '#8FA388',
    variants: [leoV1, leoV2, leoV3],
  },
  {
    id: 'img-47',
    src: gallery3Maya,
    name: 'Maya',
    role: 'Art Director',
    category: 'Characters',
    frameColor: '#ED6D52',
    variants: [mayaV1, mayaV2, gallery3Maya],
  },
  {
    id: 'img-19',
    src: gallery4Marcus,
    name: 'Marcus',
    role: 'Systems Architect',
    category: 'Characters',
    frameColor: '#2550D0',
    variants: [marcusV1, marcusV2, gallery4Marcus],
  },
  {
    id: 'img-46',
    src: gallery5Dante,
    name: 'Dante',
    role: 'Brand Strategist',
    category: 'Characters',
    frameColor: '#DFB67E',
    variants: [gallery5Dante],
  },
  {
    id: 'img-44',
    src: gallery6Sora,
    name: 'Sora',
    role: 'Motion Designer',
    category: 'Characters',
    frameColor: '#B72E5C',
    variants: [soraV1, gallery6Sora],
  },
  {
    id: 'img-32',
    src: gallery7Tariq,
    name: 'Tariq',
    role: 'Design Engineer',
    category: 'Characters',
    frameColor: '#C45D2D',
    variants: [gallery7Tariq],
  },
  {
    id: 'img-49',
    src: gallery8Kai,
    name: 'Kai',
    role: 'Creative Technologist',
    category: 'Characters',
    frameColor: '#9E73F5',
    variants: [gallery8Kai],
  },
  {
    id: 'img-40',
    src: gallery9Amara,
    name: 'Amara',
    role: 'Visual Director',
    category: 'Characters',
    frameColor: '#AEB47C',
    variants: [gallery9Amara],
  },
];

export const PROP_ITEMS: GalleryItem[] = [
  { id: 'prop-01', src: prop01, name: '1968 Danish Teak Credenza', role: 'Mid-century Credenza · Study I', category: 'Props', frameColor: '#868d64' },
  { id: 'prop-02', src: prop02, name: 'Walnut Lowboard Credenza', role: 'Mid-century Credenza · Study II', category: 'Props', frameColor: '#bf6540' },
  { id: 'prop-03', src: prop03, name: 'Stoneware Shelf Study', role: 'Pottery Pieces · Study I', category: 'Props', frameColor: '#c26a42' },
  { id: 'prop-04', src: prop04, name: 'Terracotta Vessels', role: 'Pottery Pieces · Study II', category: 'Props', frameColor: '#cb724d' },
  { id: 'prop-05', src: prop05, name: 'Window Sill Ceramics', role: 'Ceramic Vessels · Morning Light', category: 'Props', frameColor: '#516170' },
  { id: 'prop-06', src: prop06, name: 'Amber Vase & Window Sill', role: 'Ceramic Vessels · Afternoon', category: 'Props', frameColor: '#516170' },
  { id: 'prop-07', src: prop07, name: 'Linen Sofa & Lounge', role: 'Living Space · Study I', category: 'Props', frameColor: '#e3a61a' },
  { id: 'prop-08', src: prop08, name: 'Cream Lounge & Oak Table', role: 'Living Space · Study II', category: 'Props', frameColor: '#e1a938' },
  { id: 'prop-09', src: prop09, name: 'Low Credenza & Vinyl Shelf', role: 'Audio Console · Study I', category: 'Props', frameColor: '#d5a03a' },
  { id: 'prop-10', src: prop10, name: 'Hi-Fi Console & Records', role: 'Audio Console · Study II', category: 'Props', frameColor: '#857e3a' },
  { id: 'prop-11', src: prop11, name: 'Vintage Console Setup', role: 'Audio Console · Study III', category: 'Props', frameColor: '#f9b68c' },
  { id: 'prop-12', src: prop12, name: 'Turntable & Crate', role: 'Vinyl Deck · Study I', category: 'Props', frameColor: '#d5a948' },
  { id: 'prop-13', src: prop13, name: 'Wooden Turntable', role: 'Vinyl Deck · Study II', category: 'Props', frameColor: '#413121' },
  { id: 'prop-14', src: prop14, name: 'Reel-to-Reel Tape Machine', role: 'Retro Tape & Headphones', category: 'Props', frameColor: '#194495' },
  { id: 'prop-15', src: prop15, name: 'Marantz Receiver & Hi-Fi', role: 'Stereo Receiver & Vinyls', category: 'Props', frameColor: '#195c65' },
  { id: 'prop-16', src: prop16, name: 'Brass Floor Lamp & Sofa', role: 'Lighting · Study I', category: 'Props', frameColor: '#603117' },
  { id: 'prop-17', src: prop17, name: 'Arching Lamp Over Green Sofa', role: 'Lighting · Study II', category: 'Props', frameColor: '#443a31' },
  { id: 'prop-18', src: prop18, name: 'Walnut Desk & Task Lamp', role: 'Lighting · Study III', category: 'Props', frameColor: '#121318' },
  { id: 'prop-19', src: prop19, name: 'Mushroom Lamp & Vinyls', role: 'Lighting · Study IV', category: 'Props', frameColor: '#ab401e' },
  { id: 'prop-20', src: prop20, name: 'Chrome Table & Task Lamp', role: 'Glass & Chrome · Study I', category: 'Props', frameColor: '#381c36' },
  { id: 'prop-21', src: prop21, name: 'Smoked Glass Coffee Table', role: 'Glass & Chrome · Study II', category: 'Props', frameColor: '#1c46ac' },
  { id: 'prop-22', src: prop22, name: 'Curved Chrome Table', role: 'Glass & Chrome · Study III', category: 'Props', frameColor: '#c7653e' },
  { id: 'prop-23', src: prop23, name: 'Noguchi-Style Art Table', role: 'Coffee Table · Study IV', category: 'Props', frameColor: '#e59b7e' },
  { id: 'prop-24', src: prop24, name: 'Sculpted Wood & Art Books', role: 'Coffee Table · Study V', category: 'Props', frameColor: '#e2a085' },
  { id: 'prop-25', src: prop25, name: 'Organic Table & Bowl', role: 'Coffee Table · Study VI', category: 'Props', frameColor: '#1e3c72' },
];

export const GALLERY_ITEMS: GalleryItem[] = [...CHARACTER_ITEMS, ...PROP_ITEMS];

const MOBILE_STRIP_ITEMS: { item: GalleryItem; stackIndex: number }[] = [
  { item: CHARACTER_ITEMS[0], stackIndex: 0 },
  { item: CHARACTER_ITEMS[2], stackIndex: 2 },
  { item: CHARACTER_ITEMS[3], stackIndex: 3 },
  { item: CHARACTER_ITEMS[5], stackIndex: 5 },
  { item: CHARACTER_ITEMS[4], stackIndex: 4 },
  { item: CHARACTER_ITEMS[1], stackIndex: 1 },
  { item: CHARACTER_ITEMS[6], stackIndex: 6 },
];

interface StackingCardProps {
  item: GalleryItem;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  onSelect: (item: GalleryItem) => void;
}

const StackingGalleryCard: React.FC<StackingCardProps> = ({
  item,
  index,
  total,
  scrollYProgress,
  onSelect,
}) => {
  const targetRotate = index % 2 === 0 ? 4 : -4;
  const step = 1 / Math.max(total - 1, 1);
  const start = Math.max(0, index * step - 0.04);
  const end = Math.min(1, index * step + 0.06);

  const rotate = useTransform(scrollYProgress, [start, end], [0, targetRotate]);
  const scale = useTransform(scrollYProgress, [start, end], [1, 0.91]);

  const isProp = item.category === 'Props';
  // Cap incremental top offset so 25-prop deck still fits cleanly inside phone viewport
  const topOffset = 72 + Math.min(index, 14) * 4;

  return (
    <div
      className="sticky w-full"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 1,
      }}
    >
      <motion.button
        type="button"
        onClick={() => onSelect(item)}
        aria-label={`Inspect ${item.name}`}
        style={{
          rotate,
          scale,
          transformOrigin: 'center center',
          borderColor: isProp ? item.frameColor : 'transparent',
          borderWidth: isProp ? '16px' : '0px',
          borderStyle: 'solid',
        }}
        className="w-full aspect-square rounded-[40px] overflow-hidden relative block p-0 bg-[#E0E0DA] cursor-pointer shadow-[0_6px_24px_rgba(15,5,6,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0506]"
      >
        <img
          src={item.src}
          alt={item.name}
          className="w-full h-full object-cover block select-none pointer-events-none"
        />
      </motion.button>
    </div>
  );
};

interface GalleryViewProps {
  initialFilter?: GalleryCategory;
}

export const GalleryView: React.FC<GalleryViewProps> = ({
  initialFilter = 'All',
}) => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>(initialFilter);
  const [hoveredCharKey, setHoveredCharKey] = useState<{ row: number; col: number } | null>(null);
  const [hoveredPropKey, setHoveredPropKey] = useState<{ row: number; col: number } | null>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState<number>(0);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);

  const stackContainerRef = useRef<HTMLDivElement>(null);

  const mobileItems =
    activeFilter === 'Props'
      ? PROP_ITEMS
      : activeFilter === 'Characters'
      ? CHARACTER_ITEMS
      : GALLERY_ITEMS;

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start 120px', 'end 520px'],
  });

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  // Reset mobile scroll position when switching filter tabs
  useEffect(() => {
    setActiveMobileIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const idx = Math.min(
        mobileItems.length - 1,
        Math.max(0, Math.round(latest * (mobileItems.length - 1)))
      );
      setActiveMobileIndex(idx);
    });
    return () => unsubscribe();
  }, [scrollYProgress, mobileItems.length]);

  const openItemModal = (item: GalleryItem) => {
    setSelectedItem(item);
    const variants = item.variants && item.variants.length > 0 ? item.variants : [item.src];
    // Start on the final result (last variant), matching Figma Frame 169 / Frame 227!
    setSelectedVariantIdx(variants.length - 1);
  };

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!selectedItem) return;
    const variants =
      selectedItem.variants && selectedItem.variants.length > 0
        ? selectedItem.variants
        : [selectedItem.src];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowRight' && variants.length > 1) {
        setSelectedVariantIdx((prev) => (prev + 1) % variants.length);
      } else if (e.key === 'ArrowLeft' && variants.length > 1) {
        setSelectedVariantIdx((prev) => (prev - 1 + variants.length) % variants.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const scrollToMobileCard = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(mobileItems.length - 1, targetIdx));
    setActiveMobileIndex(clamped);
    const container = stackContainerRef.current;
    if (!container) return;

    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(0, container.offsetHeight - 400);
    const targetProgress = clamped / Math.max(mobileItems.length - 1, 1);
    const targetScrollY =
      clamped === 0
        ? Math.max(0, containerTop - 130)
        : containerTop - 120 + targetProgress * scrollableDistance;

    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  };

  const filterTabs: GalleryCategory[] = ['All', 'Characters', 'Props'];

  // Split 9 Characters into 3 rows of 3 for Frame 208 row-expansion hover effect
  const characterRows: GalleryItem[][] = [
    CHARACTER_ITEMS.slice(0, 3),
    CHARACTER_ITEMS.slice(3, 6),
    CHARACTER_ITEMS.slice(6, 9),
  ];

  // Split 25 Props into rows of 4 for Frame 205
  const propRows: GalleryItem[][] = [];
  for (let i = 0; i < PROP_ITEMS.length; i += 4) {
    propRows.push(PROP_ITEMS.slice(i, i + 4));
  }

  const showCharactersDesktop = activeFilter === 'All' || activeFilter === 'Characters';
  const showPropsDesktop = activeFilter === 'All' || activeFilter === 'Props';

  const activeVariants = selectedItem
    ? selectedItem.variants && selectedItem.variants.length > 0
      ? selectedItem.variants
      : [selectedItem.src]
    : [];

  return (
    <div className="w-full flex flex-col gap-5 items-stretch relative">
      {/* =================================================================== */}
      {/* DESKTOP VIEW (>= md): Filter Bar + Hover-Expanding Characters/Props */}
      {/* =================================================================== */}
      <div className="hidden md:flex flex-col gap-3 w-full">
        {/* Filter Pill Bar (Frame 165 / Frame 166) */}
        <div className="w-full bg-[#FFFFFD] rounded-[20px] px-5 py-3 flex items-center justify-between shadow-sm border border-black/[0.04]">
          <div
            className="flex flex-row items-center gap-0"
            role="tablist"
            aria-label="Gallery category filter"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`p-3 rounded-[12px] flex items-center justify-center border-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#0F0506] text-[#FEFEF8]'
                      : 'bg-transparent text-[#0F0506] hover:bg-black/5'
                  }`}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '20px',
                    fontWeight: 400,
                    letterSpacing: '-2px',
                    lineHeight: 1,
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Characters 3x3 Hover-Expanding Grid (Frame 160 -> Frame 208) */}
        {showCharactersDesktop && (
          <div
            className={`w-full bg-[#FFFFFD] rounded-[40px] p-3 shadow-sm border border-black/[0.04] flex flex-col gap-[4px] transition-opacity duration-200 ${
              selectedItem ? 'opacity-60' : 'opacity-100'
            }`}
            onMouseLeave={() => setHoveredCharKey(null)}
          >
            {characterRows.map((rowItems, rIdx) => {
              const rowHasHover = hoveredCharKey?.row === rIdx;
              return (
                <div
                  key={rIdx}
                  className="w-full flex flex-row gap-[4px] items-stretch"
                >
                  {rowItems.map((item, cIdx) => {
                    const isHovered =
                      hoveredCharKey?.row === rIdx && hoveredCharKey?.col === cIdx;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setHoveredCharKey({ row: rIdx, col: cIdx })}
                        onClick={() => openItemModal(item)}
                        aria-label={`View ${item.name} — ${item.role}`}
                        style={{
                          flexGrow: isHovered ? 4 : 1,
                          flexBasis: 0,
                          transition: 'flex-grow 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className={`min-w-0 relative rounded-[40px] overflow-hidden cursor-pointer border-0 p-0 bg-[#E0E0DA] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0506] ${
                          rowHasHover && !isHovered ? 'self-stretch' : 'aspect-square'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.name}
                          className="w-full h-full object-cover block select-none"
                        />
                        {item.variants && item.variants.length > 1 && isHovered && (
                          <span
                            className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-[#FEFEF8] pointer-events-none"
                            style={{ fontFamily: "'Jost', sans-serif", fontSize: '13px' }}
                          >
                            {item.variants.length} variants · Click to explore
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        )}

        {/* Props 4-Column Hover-Expanding Grid (Section 23 Frame 205 -> Section 25 Frame 233) */}
        {showPropsDesktop && (
          <div
            className={`w-full bg-[#FFFFFD] rounded-[40px] p-4 lg:p-[40px] shadow-sm border border-black/[0.04] flex flex-col gap-[4px] transition-opacity duration-200 ${
              selectedItem ? 'opacity-60' : 'opacity-100'
            }`}
            onMouseLeave={() => setHoveredPropKey(null)}
          >
            {propRows.map((rowItems, rIdx) => {
              const rowHasHover = hoveredPropKey?.row === rIdx;
              const emptySlots = 4 - rowItems.length;

              return (
                <div
                  key={rIdx}
                  className="w-full flex flex-row gap-[4px] items-stretch"
                >
                  {rowItems.map((item, cIdx) => {
                    const isHovered =
                      hoveredPropKey?.row === rIdx && hoveredPropKey?.col === cIdx;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setHoveredPropKey({ row: rIdx, col: cIdx })}
                        onClick={() => openItemModal(item)}
                        aria-label={`View ${item.name}`}
                        style={{
                          borderColor: item.frameColor,
                          flexGrow: isHovered ? 3 : 1,
                          flexBasis: 0,
                          transition: 'flex-grow 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                        className={`min-w-0 rounded-[40px] border-[12px] lg:border-[20px] border-solid overflow-hidden relative cursor-pointer p-0 bg-[#E0E0DA] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0506] ${
                          rowHasHover && !isHovered ? 'self-stretch' : 'aspect-square'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.name}
                          className="w-full h-full object-cover block select-none"
                          loading="lazy"
                        />
                      </button>
                    );
                  })}

                  {/* Empty grid spacers so incomplete final row keeps exact 4-column proportions */}
                  {Array.from({ length: emptySlots }).map((_, sIdx) => (
                    <div
                      key={`spacer-${sIdx}`}
                      aria-hidden="true"
                      style={{ flexGrow: 1, flexBasis: 0 }}
                      className={rowHasHover ? 'self-stretch pointer-events-none' : 'aspect-square pointer-events-none'}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* MOBILE VIEW (< md): Filter Pills + Controls + Scroll-Stacking Deck  */}
      {/* =================================================================== */}
      <div className="flex md:hidden flex-col gap-3 w-full max-w-[394px] mx-auto">
        {/* Sticky Top Controls & Filter Bar */}
        <div className="sticky top-2 z-30 w-full px-1 py-1 rounded-[16px] bg-[#E0E0DA]/90 backdrop-blur-sm flex flex-row items-center justify-between">
          {/* Category Filter Pills (All | Characters | Props) */}
          <div className="flex flex-row items-center">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3 py-2.5 rounded-[12px] flex items-center justify-center border-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#0F0506] text-[#FEFEF8]'
                      : 'bg-transparent text-[#0F0506] hover:bg-black/5'
                  }`}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: '18px',
                    fontWeight: 400,
                    letterSpacing: '-1.5px',
                    lineHeight: 1,
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Prev / Next Stack Arrows */}
          <div className="flex flex-row items-center gap-0">
            <button
              type="button"
              onClick={() => scrollToMobileCard(activeMobileIndex - 1)}
              disabled={activeMobileIndex === 0}
              aria-label="Previous Item"
              className={`w-11 h-11 bg-[#0F0506] rounded-[12px] flex items-center justify-center border-0 transition-all ${
                activeMobileIndex === 0
                  ? 'opacity-25 cursor-not-allowed'
                  : 'opacity-100 active:scale-95 cursor-pointer shadow-sm'
              }`}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M14.3346 16.6654L9.66797 11.9987L14.3346 7.33203"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="#FCFCED"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollToMobileCard(activeMobileIndex + 1)}
              disabled={activeMobileIndex >= mobileItems.length - 1}
              aria-label="Next Item"
              className={`w-11 h-11 bg-[#0F0506] rounded-[12px] flex items-center justify-center border-0 transition-all ${
                activeMobileIndex >= mobileItems.length - 1
                  ? 'opacity-25 cursor-not-allowed'
                  : 'opacity-100 active:scale-95 cursor-pointer shadow-sm'
              }`}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9.66927 16.6654L14.3359 11.9987L9.66927 7.33203"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  stroke="#FCFCED"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Scroll-Stacking Portrait / Prop Deck */}
        <div
          ref={stackContainerRef}
          className="w-full bg-[#FFFFFD] rounded-[40px] p-3 pb-10 shadow-sm border border-black/[0.04] flex flex-col gap-1 overflow-x-clip"
        >
          {mobileItems.map((item, idx) => (
            <StackingGalleryCard
              key={`${activeFilter}-${item.id}`}
              item={item}
              index={idx}
              total={mobileItems.length}
              scrollYProgress={scrollYProgress}
              onSelect={openItemModal}
            />
          ))}
        </div>

        {/* 7-Avatar Thumbnail Strip (when viewing Characters or All) */}
        {activeFilter !== 'Props' && (
          <div className="w-full bg-[#FFFFFD] rounded-[40px] p-2 shadow-sm border border-black/[0.04] flex flex-row items-center justify-between gap-1">
            {MOBILE_STRIP_ITEMS.map(({ item, stackIndex }) => {
              const isActive = activeMobileIndex === stackIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Jump to ${item.name}`}
                  onClick={() => scrollToMobileCard(stackIndex)}
                  className={`flex-1 min-w-0 aspect-square rounded-[20px] overflow-hidden p-0 border-0 bg-transparent cursor-pointer transition-all active:scale-95 ${
                    isActive ? 'ring-2 ring-[#0F0506]' : ''
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    className="w-full h-full object-cover block select-none pointer-events-none"
                    loading="lazy"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* VARIANT EVOLUTION MODAL (Section 21 Frame 169 / 227 + Section 22)   */}
      {/* Click outside to exit and return to default view!                   */}
      {/* =================================================================== */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.name} variants`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: selectedItem.frameColor }}
              className="w-full max-w-[394px] md:max-w-[600px] rounded-[40px] md:rounded-[64px] p-3 md:p-8 shadow-2xl flex flex-col gap-3"
            >
              {/* Main Variant Hero Image */}
              <div className="w-full aspect-square rounded-[32px] md:rounded-[48px] overflow-hidden bg-black/10 relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeVariants[selectedVariantIdx]}
                    src={activeVariants[selectedVariantIdx]}
                    alt={`${selectedItem.name} variant ${selectedVariantIdx + 1}`}
                    initial={{ opacity: 0.65, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.65, scale: 0.985 }}
                    transition={{ duration: 0.16 }}
                    className="w-full h-full object-cover block select-none"
                  />
                </AnimatePresence>
              </div>

              {/* Variant Strip (for characters with iterations) OR Prop Caption */}
              {activeVariants.length > 1 ? (
                <div className="w-full bg-[#FFFFFD] rounded-[28px] md:rounded-[36px] p-2.5 md:p-3 flex flex-row items-center gap-[4px]">
                  {activeVariants.map((variantSrc, vIdx) => {
                    const isSelected = selectedVariantIdx === vIdx;
                    return (
                      <button
                        key={vIdx}
                        type="button"
                        aria-label={`Select ${selectedItem.name} variant ${vIdx + 1}`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedVariantIdx(vIdx)}
                        className={`flex-1 min-w-0 aspect-square rounded-[20px] md:rounded-[28px] overflow-hidden border-0 p-0 bg-transparent cursor-pointer transition-opacity duration-200 ${
                          isSelected ? 'opacity-60' : 'opacity-100 hover:opacity-85'
                        }`}
                      >
                        <img
                          src={variantSrc}
                          alt={`${selectedItem.name} iteration ${vIdx + 1}`}
                          className="w-full h-full object-cover block select-none pointer-events-none"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="w-full bg-[#FFFFFD] rounded-[28px] md:rounded-[36px] px-5 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p
                      className="m-0 truncate"
                      style={{
                        fontFamily: "'Mona Sans Condensed', 'Mona Sans', sans-serif",
                        fontSize: '24px',
                        fontWeight: 700,
                        lineHeight: 1.1,
                        color: '#0F0506',
                      }}
                    >
                      {selectedItem.name}
                    </p>
                    <p
                      className="m-0 truncate"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: '14px',
                        color: '#746E6F',
                      }}
                    >
                      {selectedItem.role}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-4 py-2 rounded-[12px] bg-[#0F0506] text-[#FEFEF8] border-0 cursor-pointer shrink-0 hover:opacity-90"
                    style={{ fontFamily: "'Jost', sans-serif", fontSize: '14px' }}
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
