import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [enviado, setEnviado] = useState(false);
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({
    nome: "",
    idade: "",
    cidade: "",
    estado: "",
    mao: "",
    causa: "",
    historia: "",
    foto: null,
    aceite: false,
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file" && files.length > 0) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, foto: file }));

      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const sendEmail = (imageBase64 = null) => {
      const templateParams = {
        nome: formData.nome,
        idade: formData.idade,
        cidade: formData.cidade,
        estado: formData.estado,
        mao: formData.mao,
        causa: formData.causa,
        historia: formData.historia,
        foto: imageBase64,
      };

      emailjs
        .send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          templateParams,
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
        .then(
          (result) => {
            console.log("✅ Email enviado:", result.text);
            setEnviado(true);
            setFormData({
              nome: "",
              idade: "",
              cidade: "",
              estado: "",
              mao: "",
              causa: "",
              historia: "",
              foto: null,
              aceite: false,
            });
            setPreview(null);
            setTimeout(() => setEnviado(false), 6000);
          },
          (error) => {
            console.error("❌ Erro ao enviar:", error.text);
            alert("Erro ao enviar. Tente novamente mais tarde.");
          }
        );
    };

    if (formData.foto) {
      const reader = new FileReader();
      reader.onloadend = () => sendEmail(reader.result);
      reader.readAsDataURL(formData.foto);
    } else {
      sendEmail();
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      {/* SPLASH */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 bg-gradient-to-b from-blue-900 to-blue-800 flex flex-col items-center justify-center text-white z-50 overflow-hidden"
          >
            {/* Animação das mãos */}
            <motion.svg
              viewBox="0 0 400 200"
              xmlns="http://www.w3.org/2000/svg"
              className="w-56 h-40 mb-6"
            >
              <defs>
                <linearGradient id="metalLeft" x1="0" x2="1">
                  <stop offset="0%" stopColor="#9ca3af" />
                  <stop offset="100%" stopColor="#d1d5db" />
                </linearGradient>
                <linearGradient id="metalRight" x1="1" x2="0">
                  <stop offset="0%" stopColor="#9ca3af" />
                  <stop offset="100%" stopColor="#d1d5db" />
                </linearGradient>
                <radialGradient id="light" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ffffff88" />
                  <stop offset="100%" stopColor="#ffffff00" />
                </radialGradient>
              </defs>

              <circle cx="200" cy="100" r="100" fill="url(#light)" />

              <motion.path
                d="M60 130 C120 100, 160 90, 200 110 C190 120, 120 130, 60 130 Z"
                fill="url(#metalLeft)"
                initial={{ x: -80, rotate: -5 }}
                animate={{ x: 0, rotate: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
              />

              <motion.path
                d="M340 130 C280 100, 240 90, 200 110 C210 120, 280 130, 340 130 Z"
                fill="url(#metalRight)"
                initial={{ x: 80, rotate: 5 }}
                animate={{ x: 0, rotate: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
              />

              <motion.circle
                cx="200"
                cy="110"
                r="8"
                fill="#dbeafe"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ delay: 1.6, duration: 0.6 }}
              />
            </motion.svg>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center"
            >
              Toque do Bem
            </motion.h1>
            <p className="text-blue-200 mt-2 text-sm sm:text-base">@toquedobemoficial</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER */}
<header className="sticky top-0 z-20 backdrop-blur bg-white/70 border-b border-slate-200">
  <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
    {/* Logo + nome */}
    <div className="flex items-center gap-2">
      <img
        src="/logo-toquedobem.png"
        alt="Logo Toque do Bem"
        className="h-10 w-10 rounded-full object-cover border border-blue-200 shadow-sm"
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/40x40?text=TD";
        }}
      />
      <div>
        <p className="text-lg font-semibold tracking-tight text-slate-900">
          Toque do Bem
        </p>
        <p className="text-xs text-slate-500">@toquedobemoficial</p>
      </div>
    </div>

    {/* Botões */}
    <div className="flex items-center gap-3">
      {/* Ícone do Instagram isolado */}
      <a
        href="https://www.instagram.com/toquedobemoficial"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center"
      >
        <img
          src="/instagram-icon.png"
          alt="Instagram"
          className="h-5 w-5 opacity-80 hover:opacity-100 transition"
        />
      </a>

      {/* Botão limpo de inscrição */}
      <a
        href="#inscricao"
        className="px-4 py-2 rounded-xl bg-blue-700 text-white font-medium shadow hover:bg-blue-800 transition"
      >
        Inscreva-se
      </a>
    </div>
  </div>
</header>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-b from-blue-50 via-white to-white">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
          Devolvendo o toque da vida 💙
        </h1>
        <p className="mt-4 text-lg text-slate-600 max-w-xl">
          Próteses de mão gratuitas para quem mais precisa.  
          As histórias mais inspiradoras serão selecionadas para receber uma nova chance.
        </p>
        <a
          href="#inscricao"
          className="mt-6 px-6 py-3 rounded-2xl bg-blue-700 text-white font-semibold shadow hover:shadow-md hover:bg-blue-800 transition"
        >
          Contar minha história
        </a>
      </section>

      {/* FORMULÁRIO */}
      <section id="inscricao" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">
            🖐️ Inscreva-se para o Toque do Bem
          </h2>

          {enviado ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-blue-50 border border-blue-200 rounded-2xl p-8 text-blue-700 font-medium shadow"
            >
              💙 Sua história foi enviada com sucesso!  
              Entraremos em contato caso seja selecionado(a).
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6 bg-blue-50/50 p-8 rounded-3xl shadow-md border border-slate-200"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="nome"
                  placeholder="Nome completo"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="p-3 rounded-xl border border-slate-300 w-full focus:ring-2 focus:ring-blue-600 outline-none"
                />
                <input
                  type="number"
                  name="idade"
                  placeholder="Idade"
                  value={formData.idade}
                  onChange={handleChange}
                  required
                  className="p-3 rounded-xl border border-slate-300 w-full focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="cidade"
                  placeholder="Cidade"
                  value={formData.cidade}
                  onChange={handleChange}
                  required
                  className="p-3 rounded-xl border border-slate-300 w-full focus:ring-2 focus:ring-blue-600 outline-none"
                />
                <input
                  type="text"
                  name="estado"
                  placeholder="Estado"
                  value={formData.estado}
                  onChange={handleChange}
                  required
                  className="p-3 rounded-xl border border-slate-300 w-full focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <select
                  name="mao"
                  value={formData.mao}
                  onChange={handleChange}
                  required
                  className="p-3 rounded-xl border border-slate-300 w-full focus:ring-2 focus:ring-blue-600 outline-none"
                >
                  <option value="">Selecione qual mão foi perdida</option>
                  <option value="esquerda">Esquerda</option>
                  <option value="direita">Direita</option>
                </select>
                <input
                  type="text"
                  name="causa"
                  placeholder="Como aconteceu?"
                  value={formData.causa}
                  onChange={handleChange}
                  required
                  className="p-3 rounded-xl border border-slate-300 w-full focus:ring-2 focus:ring-blue-600 outline-none"
                />
              </div>

              <textarea
                name="historia"
                placeholder="Conte sua história..."
                value={formData.historia}
                onChange={handleChange}
                required
                rows={5}
                className="w-full p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-600 outline-none resize-none"
              />

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600">
                  Envie uma foto (opcional)
                </label>
                <input
                  type="file"
                  name="foto"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full text-sm"
                />
                {preview && (
                  <img
                    src={preview}
                    alt="Pré-visualização"
                    className="mt-3 rounded-xl max-h-56 object-cover border border-blue-200"
                  />
                )}
              </div>

              <label className="flex items-start gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  name="aceite"
                  checked={formData.aceite}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
                Autorizo o uso da minha história e imagem para o projeto Toque do Bem.
              </label>

              <button
                type="submit"
                className="w-full bg-blue-700 text-white font-semibold py-3 rounded-xl shadow hover:bg-blue-800 transition"
              >
                Enviar minha história 💙
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-50 border-t border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} Toque do Bem — Cada história é um novo toque de esperança.
          </p>
          <p className="text-sm text-slate-500">
            Produzido por <span className="font-semibold text-slate-700">DUTRA QUANTUM</span>
          </p>
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE INSTAGRAM */}
      <motion.a
        href="https://www.instagram.com/toquedobemoficial"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir Instagram Toque do Bem"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 z-40 p-3 bg-white rounded-full shadow-lg border border-slate-200"
      >
        <img
          src="/instagram-icon.png"
          alt="Instagram"
          className="h-8 w-8"
          onError={(e) => {
            e.target.src = "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png";
          }}
        />
      </motion.a>
    </div>
  );
}
