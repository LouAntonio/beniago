import { useTranslation } from 'react-i18next';
import RamoProduto from './RamoProduto';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Consumiveis() {
	const { t } = useTranslation();
	useDocumentTitle(t('home.form.options.consumiveis') + ' | Beniago Internacional');

	return (
		<RamoProduto
			titulo={t('home.form.options.consumiveis')}
			descricao={t('ramo.desc2')}
		/>
	);
}
