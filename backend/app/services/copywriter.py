"""Servico de geracao de roteiro/copy do anuncio com IA.

Em modo mock: retorna roteiros pre-escritos.
Em modo live: usa OpenAI GPT para gerar roteiros otimizados para TikTok/Kwai.
"""

from app.config import settings
from app.models.product import Product

MOCK_SCRIPTS = {
    "default": {
        "script": (
            "Gente, voces PRECISAM ver isso! 🔥\n"
            "Esse {product} ta custando apenas R${price}!\n"
            "O preco original era R${original_price}... isso e {discount}% de desconto!\n"
            "Ja vendeu mais de {sales} unidades e a avaliacao e {rating} estrelas.\n"
            "Corre que ta acabando! Link na bio! 👇"
        ),
        "hashtags": "#TikTokMadeMeBuyIt #Comprinhas #Oferta #Desconto #Shopee #AchadosDaInternet",
    },
    "tech": {
        "script": (
            "Olha esse gadget INCRIVEL que eu achei! 🤯\n"
            "{product} por apenas R${price}!\n"
            "Era R${original_price}, ta com {discount}% OFF!\n"
            "{sales} pessoas ja compraram e a nota e {rating}!\n"
            "Vale MUITO a pena! Link na bio! 🔗"
        ),
        "hashtags": "#Tech #Gadgets #Tecnologia #Oferta #TikTokMadeMeBuyIt #Shopee",
    },
    "beauty": {
        "script": (
            "Meninas, achei o MELHOR custo-beneficio! 💄\n"
            "{product} por R${price} (era R${original_price})!\n"
            "Isso e {discount}% de desconto!\n"
            "{rating} estrelas com {sales} vendas... ta aprovadissimo!\n"
            "Corre pro link na bio antes que acabe! 💕"
        ),
        "hashtags": "#Beleza #Skincare #Beauty #Oferta #AchadosDaInternet #TikTok",
    },
}


class CopywriterResult:
    def __init__(self, script: str, hashtags: str):
        self.script = script
        self.hashtags = hashtags


def generate_ad_copy(product: Product) -> CopywriterResult:
    """Gera roteiro do anuncio para um produto."""
    if settings.is_mock:
        return _mock_generate(product)
    return _live_generate(product)


def _get_template_key(category: str | None) -> str:
    if not category:
        return "default"
    cat = category.lower()
    if cat in ("eletronicos", "games", "informatica"):
        return "tech"
    if cat in ("beleza", "saude", "cosmeticos"):
        return "beauty"
    return "default"


def _mock_generate(product: Product) -> CopywriterResult:
    template_key = _get_template_key(product.category)
    template = MOCK_SCRIPTS[template_key]

    discount = 0
    if product.original_price and product.original_price > 0:
        discount = round((1 - product.price / product.original_price) * 100)

    script = template["script"].format(
        product=product.title,
        price=f"{product.price:.2f}",
        original_price=f"{product.original_price:.2f}" if product.original_price else "N/A",
        discount=discount,
        sales=f"{product.sales_count:,}".replace(",", "."),
        rating=product.rating or "4.5",
    )

    return CopywriterResult(script=script, hashtags=template["hashtags"])


def _live_generate(product: Product) -> CopywriterResult:
    # TODO: Implementar com OpenAI GPT
    # prompt = f"""
    # Voce e um copywriter especialista em anuncios de TikTok/Kwai.
    # Gere um roteiro curto (max 15 segundos de fala) para o produto:
    # - Nome: {product.title}
    # - Preco: R${product.price}
    # - Descricao: {product.description}
    # - Categoria: {product.category}
    #
    # O roteiro deve ser empolgante, usar linguagem jovem brasileira,
    # ter CTA forte e gerar urgencia.
    # Tambem gere 5-8 hashtags relevantes.
    # """
    raise NotImplementedError("Live copywriter nao implementado ainda")
