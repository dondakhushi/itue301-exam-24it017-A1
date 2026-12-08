export default function authorize(_role) {
  return (_req, res) => {
    res.status(501).json({ message: 'Authorization is not implemented yet.' });
  };
}
