import { useTranslation } from 'react-i18next';
import RamoProduto from './RamoProduto';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Medicamentos() {
	const { t } = useTranslation();
	useDocumentTitle(t('home.form.options.medicamentos') + ' | Beniago Internacional');

	return (
		<RamoProduto
			titulo={t('home.form.options.medicamentos')}
			descricao={t('ramo.desc2')}
		/>
	);
}
