    const getDatos = () => {
        useEffect(() => {
            const cargarDatos = async () => {
                try {
                    const data = await getWeatherData('Buenos Aires', 1);
                    setWeatherData(data)
                } catch (error) {
                    setError('Error al obtener los datos del clima');
                } finally {
                    setLoading(false);
                }
            }
            cargarDatos();
        }, []);
    }
export default getDatos();