import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [itens, setItens] = useState([]);

  const adicionarItem = (produto, quantidade) => {
    setItens((prev) => {
      const existente = prev.find((i) => i.produto.id === produto.id);
      if (existente) {
        return prev.map((i) =>
          i.produto.id === produto.id
            ? { ...i, quantidade: i.quantidade + quantidade }
            : i
        );
      }
      return [...prev, { produto, quantidade }];
    });
  };

  const limparCarrinho = () => setItens([]);

  const total = itens.reduce(
    (acc, curr) => acc + curr.produto.preco * curr.quantidade,
    0
  );

  return (
    <CartContext.Provider value={{ itens, adicionarItem, limparCarrinho, total }}>
      {children}
    </CartContext.Provider>
  );
};