import { useParams } from 'react-router';
import PaletteForm from '../components/PaletteForm';
import { useEffect, useState } from 'react';

function Edit({ palettes, updatePalette }) {
  const [currentPalette, setCurrentPalette] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    setCurrentPalette(palettes.find((p) => p.id == id));
  }, []);

  return (
    <div>
      <h1>Edit Page</h1>
      <PaletteForm
        palettes={palettes}
        currentPalette={currentPalette}
        updatePalette={updatePalette}
      />
    </div>
  );
}

export default Edit;
