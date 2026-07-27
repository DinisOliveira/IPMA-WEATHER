import type { ForecastTarget } from "../types";
import SearchBox from "./SearchBox";
import QuickChips from "./QuickChips";

interface Props {
	target: ForecastTarget;
	onSelect: (target: ForecastTarget) => void;
}

export default function SideBar({ target, onSelect }: Props) {
	return (
		<aside className="sidebar sidebar-screen" aria-label="Pesquisa de localizações">
			<div className="sidebar-card">
                
				<div className="sidebar-content">
					<p className="sidebar-eyebrow">Explorar localizações</p>
					<h1 className="sidebar-title">Pesquisar previsão</h1>

					<p className="sidebar-copy">
						Procure uma cidade do IPMA ou qualquer localidade para ver previsão diária e horária.
					</p>
					<p className="sidebar-helper">
						A pesquisa fecha automaticamente quando escolher um local.
					</p>
                
					<SearchBox onSelect={onSelect} />
					<QuickChips currentCityId={target.location?.id} onSelect={onSelect} />
				</div>
			</div>
		</aside>
	);
}
