import Link from "next/link";
import type { ReactNode } from "react";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="bg-white py-16 md:pb-9 md:pt-[74px]">
      <div className="mx-auto grid w-full max-w-[1240px] gap-9 px-4 md:px-8 lg:grid-cols-[1.5fr_1fr_0.8fr] lg:gap-20">
        <div>
          <Brand />
          <p className="mt-6 max-w-[430px] text-[17px] leading-[1.55] text-body">
            Acompañamos a las empresas en su camino hacia la transformación digital.
          </p>
          <p className="mt-6 max-w-[430px] text-[17px] leading-[1.55] text-body">
            Lamadrid 470, Piso 1, Of. 18 · Zona I
            <br />
            Polo Tecnológico de Rosario
          </p>
        </div>
        <FooterColumn title="Contacto">
          <Link href="mailto:info@consultoresenit.com.ar">info@consultoresenit.com.ar</Link>
          <Link href="tel:+543415278964">+54 341 5278964 / 66</Link>
          <Link href="https://wa.me/5493412801694">WhatsApp: +54 9 3412 80-1694</Link>
        </FooterColumn>
        <FooterColumn title="Más de CIT">
          <Link href="#modulos">RPA / IA</Link>
          <Link href="#modulos">Servicios profesionales</Link>
          <Link href="/casos-de-exito/">Casos de éxito</Link>
        </FooterColumn>
      </div>

      <div className="mx-auto mt-14 flex w-full max-w-[1240px] flex-col gap-4 border-t border-line px-4 pt-8 text-body md:flex-row md:justify-between md:px-8">
        <span>© 2026 Consultores en IT. Todos los derechos reservados.</span>
        <strong className="text-ink">Optimizamos tu presente, multiplicamos tu futuro.</strong>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-lg font-black text-ink">{title}</h3>
      <div className="grid gap-2.5 font-semibold text-body">{children}</div>
    </div>
  );
}
