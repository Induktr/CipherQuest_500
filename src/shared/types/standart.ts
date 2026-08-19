import type { Component, DetailsHTMLAttributes, HTMLAttributes, PropsWithoutRef, ReactNode, Ref, RefAttributes, RefObject } from "react";

export type AudioProps = {
    src: string;
    volume: number;
    isPlaying: boolean;
}

export interface BaseProps extends Partial<Omit<HTMLAttributes<Component>, "children">> {
    className: string;
    children: ReactNode;
}

export type HeaderProps = {
    className: string;
    children: ReactNode;
}

export interface BadgeProps extends Pick<HeaderProps, "className" | "children"> {}

export interface ButtonProps extends Partial<Omit<DetailsHTMLAttributes<HTMLButtonElement>, "children">> {
    className: string;
    children: ReactNode;
}

export interface EyebrowProps extends Partial<Omit<HTMLSpanElement, "children">> {
    className: string;
    children: ReactNode;
}

export interface InputProps extends Partial<Omit<HTMLInputElement, "children">> {
    className: string;
    children: ReactNode;
}

export interface AnnBarProps extends Partial<Omit<HTMLInputElement, "children">> {
    className: string;
    children: ReactNode;
}

export interface CardProps extends Partial<Omit<HTMLInputElement, "children">> {
    className: string;
    children: ReactNode;
}

export interface FooterProps extends Partial<Omit<HTMLDivElement, "children">> {
    className: string;
    children: ReactNode;
}

export type ModalType = "default" | "panel" | null;

type ModalNavType = "default" | "panel";

export interface ModalProps extends Partial<Omit<DetailsHTMLAttributes<HTMLDivElement>, "children">> {
    className: string;
    children: ReactNode;
    type: ModalType;
    isOpen: boolean;
    onClose: () => void;
}

export interface ModalNavProps extends Partial<Omit<DetailsHTMLAttributes<HTMLDivElement>, "children">> {
    className: string;
    children: ReactNode;
    type: ModalNavType;
    isOpen: boolean;
    onClose: () => void;
}

export type AudioButtonProps = {
  src?: string;
  children: ReactNode;
  className: string;
};

export interface TabsProps extends DetailsHTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    className: string;
};

export type TabType = 'telegram' | 'qr';