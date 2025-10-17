import React, { createContext, useState } from 'react';

export const CollectionContext = createContext();

export const CollectionProvider = ({ children }) => {
  const [collection, setCollection] = useState([]);

  const addToCollection = (product) => {
    if (!collection.find((p) => p.id === product.id)) {
      setCollection([...collection, product]);
    }
  };

  const removeFromCollection = (productId) => {
    setCollection(collection.filter((p) => p.id !== productId));
  };

  const isInCollection = (productId) => {
    return collection.some((p) => p.id === productId);
  };

  return (
    <CollectionContext.Provider
      value={{ collection, addToCollection, removeFromCollection, isInCollection }}
    >
      {children}
    </CollectionContext.Provider>
  );
};