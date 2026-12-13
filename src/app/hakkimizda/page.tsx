import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkımızda — Sarıaslan Ticaret",
  description: "Sarıaslan Ticaret'in tedarik yaklaşımı ve kapsamı.",
};

export default function HakkimizdaPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm uppercase tracking-wide text-wheat">Hakkımızda</p>
      <h1 className="mt-2 font-display text-3xl font-medium">
        İhtiyacınızı biliyoruz, doğru tedariki buluyoruz
      </h1>
      <div className="mt-6 space-y-5 text-ink/75">
        <p>
          Sarıaslan Ticaret, ihtiyacınız olan mal veya hizmeti sizin adınıza
          araştırır, doğru tedarikçiyle buluşturur ve en rekabetçi fiyata
          sözleşmeye bağlar. Kendi stoğumuzdan satış yapmayız — sürecin her
          adımında sizin temsilciniz olarak çalışırız.
        </p>
        <p>
          Tedarikçi seçiminden fiyat müzakeresine, kalite kontrolünden teslim
          takibine kadar süreci uçtan uca yönetiriz; şeffaf fiyatlandırma ve
          güvenilir teslimat önceliğimizdir.
        </p>
        <p className="text-sm text-ink/50">
          Bu sayfanın içeriği yer tutucudur — şirket geçmişi, ekip ve kapsam
          bilgileriyle güncellenmelidir.
        </p>
      </div>
    </div>
  );
}
