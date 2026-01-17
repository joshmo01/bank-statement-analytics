import { NavLink } from 'react-router-dom';
import { useApplicant } from '../../context/ApplicantContext';

const NavItem = ({ to, icon, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
          ? 'bg-blue-50 text-blue-700'
          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`
      }
    >
      <span className="text-lg">{icon}</span>
      {children}
    </NavLink>
  );
};

export const Sidebar = () => {
  const { applicants, currentApplicant, setCurrentApplicant } = useApplicant();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-4 flex flex-col">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
          <span className="text-2xl">📊</span>
          BSA Dashboard
        </h2>
      </div>

      <nav className="flex flex-col gap-1 mb-6">
        <NavItem to="/" icon="📈">Dashboard</NavItem>
        <NavItem to="/applicants" icon="👥">Applicants</NavItem>
        <NavItem to="/compare" icon="⚖️">Compare</NavItem>
        <NavItem to="/applicants/new" icon="➕">New Applicant</NavItem>
      </nav>

      <div className="border-t border-gray-200 pt-4 mt-auto">
        <label className="block text-xs font-medium text-gray-500 mb-2">
          Current Applicant
        </label>
        <select
          value={currentApplicant?.id || ''}
          onChange={(e) => setCurrentApplicant(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {applicants.map((app) => (
            <option key={app.id} value={app.id}>
              {app.name}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
};
