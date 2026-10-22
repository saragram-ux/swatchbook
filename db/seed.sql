INSERT INTO collections (name) VALUES
  ('Brand'),
  ('Neutral');

INSERT INTO tokens (name, key, value, text_color, description, collection_id) VALUES
  ('Black', 'color.neutral.950', '#0A0A04', 'white', 'Primär text och mörk bakgrund.', 2),
  ('Green', 'color.brand.green', '#1BB36A', 'black', 'Bekräftelser och lyckade åtgärder.', 1),
  ('Light Blue', 'color.brand.blue', '#24D1FE', 'black', 'Information och länkar.', 1),
  ('Purple', 'color.brand.purple', '#B88EFE', 'black', 'Accent för markeringar och illustrationer.', 1),
  ('Pink', 'color.brand.pink', '#FBC6F2', 'black', 'Mjuk bakgrund för highlights.', 1),
  ('Orange', 'color.brand.orange', '#EFB43D', 'black', 'Varningar och uppmärksamhet.', 1),
  ('Yellow', 'color.brand.yellow', '#EAFF00', 'black', 'Kraftfull accent för badges och nyheter.', 1),
  ('Gray', 'color.neutral.200', '#ECEDEE', 'black', 'Dämpade ytor och tabellhuvud.', 2),
  ('White', 'color.neutral.50', '#FAFAFA', 'black', 'Kort, formulär och ljus bakgrund.', 2);

