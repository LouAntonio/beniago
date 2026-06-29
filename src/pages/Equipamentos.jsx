import { useTranslation } from 'react-i18next';
import RamoProduto from './RamoProduto';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Equipamentos() {
	const { t } = useTranslation();
	useDocumentTitle(t('home.form.options.equipamentos') + ' | Beniago Internacional');

	return (
		<RamoProduto
			titulo={t('home.form.options.equipamentos')}
			descricao={t('ramo.desc2')}
		/>
	);
}
