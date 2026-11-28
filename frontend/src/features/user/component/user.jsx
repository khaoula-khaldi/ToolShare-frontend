import { useNavigate } from "react-router-dom";
import useCreateUser from "../hooks/useCreateUser";

function CreateUser() {
  const navigate = useNavigate();
  const {
    handleSubmit,
    isLoading,
    error,
    success,
  } = useCreateUser();

  async function handleForm(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: formData.get("role"),
    };

    try {
      await handleSubmit(data);
      e.target.reset();
      navigate('/admin/users')
    } catch (err) {
      // L'erreur est déjà gérée dans le hook.
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#73866D]/10 text-[#73866D]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2m16 0v-2a4 4 0 00-3-3.87M12 7a4 4 0 11-8 0 4 4 0 018 0zm7 0v6m3-3h-6"
                />
              </svg>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                Créer un utilisateur
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Ajouter un nouveau compte à ToolShare
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleForm} className="p-6 space-y-5">

          {/* Nom et Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Ex : Ahmed Alaoui"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition focus:bg-white focus:border-[#73866D] focus:ring-2 focus:ring-[#73866D]/15"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Adresse email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="exemple@email.com"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition focus:bg-white focus:border-[#73866D] focus:ring-2 focus:ring-[#73866D]/15"
              />
            </div>

          </div>

          {/* Password */}
          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Saisir un mot de passe"
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-800 placeholder-gray-400 outline-none transition focus:bg-white focus:border-[#73866D] focus:ring-2 focus:ring-[#73866D]/15"
            />
            <p className="text-xs text-gray-400">
              Choisissez un mot de passe sécurisé.
            </p>
          </div>

          {/* Role */}
          <div className="space-y-2">
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">
              Rôle de l'utilisateur
            </label>
            <select
              id="role"
              name="role"
              required
              defaultValue=""
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 outline-none transition focus:bg-white focus:border-[#73866D] focus:ring-2 focus:ring-[#73866D]/15"
            >
              <option value="" disabled>
                Sélectionner un rôle
              </option>
              <option value="Admin">Administrateur</option>
              <option value="Gestionnaire">Gestionnaire</option>
              <option value="Utilisateur">Utilisateur</option>
            </select>
          </div>

          {/* Messages */}
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-100 text-red-600 text-sm">
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 border border-green-100 text-green-700 text-sm">
              <span>Utilisateur créé avec succès !</span>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-100">

            <button
                type="button"
                onClick={() => navigate("/admin/users")}
                className="w-full sm:w-auto px-7 py-3 rounded-lg bg-blue-100 text-white font-medium shadow-sm hover:bg-blue-500 transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
                Voir tous les utilisateurs
            </button>

            <button type="submit" disabled={isLoading}
              className="w-full sm:w-auto px-7 py-3 rounded-lg bg-blue-100 text-white font-medium shadow-sm hover:bg-blue-500 transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
                {isLoading ? "Création..." : "Créer l'utilisateur"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateUser;
