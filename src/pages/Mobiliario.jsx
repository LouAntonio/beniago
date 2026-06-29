import { useTranslation } from 'react-i18next';
import RamoProduto from './RamoProduto';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Mobiliario() {
	const { t } = useTranslation();
	useDocumentTitle(t('home.form.options.mobiliario') + ' | Beniago Internacional');

	return (
		<RamoProduto
			titulo={t('home.form.options.mobiliario')}
			descricao={t('ramo.desc2')}
		/>
	);
}
