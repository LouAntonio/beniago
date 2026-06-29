import RamoProduto from './RamoProduto';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Consumiveis() {
	useDocumentTitle('Consumíveis | Beniago Internacional');
	return (
		<RamoProduto
			titulo="Consumíveis"
			descricao="A Beniago Internacional é uma empresa sediada em Angola e que está preparada e qualificada em diversas áreas , Integramos profissionais que reúnem qualificação comprovada , experiencia que lhes confere senioridade e qualidade técnica , em diversas áreas técnicas."
		/>
	);
}
