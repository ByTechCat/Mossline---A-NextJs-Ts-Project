"use client";

import React from "react";
import { motion, Transition } from "framer-motion";
import Image from "next/image";

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
};

type MenuItemProps = {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
};

export const MenuItem: React.FC<MenuItemProps> = ({
  setActive,
  active,
  item,
  children,
}) => (
  <div onMouseEnter={() => setActive(item)} className="relative ">
    <motion.span
      transition={{ duration: 0.3 }}
      className="cursor-pointer text-[#05250B] font-bold text:md md:text-lg  hover:opacity-90"
    >
      {item}
    </motion.span>

    {active === item && children && (    //this is for the active items we just add a condition children ok that just means that check if children exist and then make a dropdown
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={transition}
        className="absolute top-[calc(100%_+_1.2rem)] left-1/2 -translate-x-1/2 pt-4"
      >
        <motion.div
          layoutId="active-menu"
          transition={transition}
          className="bg-[#05250B]  rounded-2xl overflow-hidden border border-black/20 dark:border-white/20 shadow-lg"
        >
          <div className="w-max h-full p-4">{children}</div>
        </motion.div>
      </motion.div>
    )}
  </div>
);

type MenuProps = {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
};

export const Menu: React.FC<MenuProps> = ({ setActive, children }) => (
  <nav
    onMouseLeave={() => setActive(null)}
    className="relative rounded-full  bg-[#bad596] border border-transparent 
     dark:border-white/20 shadow-lg flex justify-center gap-4 md:gap-15 px-8 py-6 max-w-full sm:max-w-none mx-auto"
  >
    {children}
  </nav>
);

type ProductItemProps = {
  title: string;
  description: string;
  href: string;
  src: string;
};

export const ProductItem: React.FC<ProductItemProps> = ({
  title,
  description,
  href,
  src,
}) => (
  <a href={href} className="flex space-x-3">
    <Image
      src={src}
      width={140}
      height={70}
      alt={title}
      className="shrink-0 rounded-md shadow-lg"
    />
    <div>
      <h4 className="text-lg font-bold text-black dark:text-white">{title}</h4>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-[10rem]">
        {description}
      </p>
    </div>
  </a>
);

type HoveredLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: React.ReactNode;
};

export const HoveredLink: React.FC<HoveredLinkProps> = ({ children, ...rest }) => (
  <a {...rest} className=" text-[#bad596]">
    {children}
  </a>
);
